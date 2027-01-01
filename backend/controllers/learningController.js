const LearningModule = require('../models/LearningModule');
const QuizProgress = require('../models/QuizProgress');
const Notification = require('../models/Notification');

// GET /api/learning/modules
exports.getModules = async (req, res, next) => {
  try {
    const [modules, progressList] = await Promise.all([
      LearningModule.find().sort({ moduleNumber: 1 }),
      QuizProgress.find({ userId: req.user._id }),
    ]);

    const progressMap = {};
    for (const p of progressList) {
      progressMap[p.moduleNumber] = p;
    }

    const enriched = modules.map((m) => {
      const prog = progressMap[m.moduleNumber];
      return {
        ...m.toObject(),
        progress: prog
          ? {
              completed: prog.completed,
              score: prog.score,
              badgeEarned: prog.badgeEarned,
              completedAt: prog.completedAt,
            }
          : {
              completed: false,
              score: 0,
              badgeEarned: '',
              completedAt: null,
            },
      };
    });

    const completedCount = enriched.filter((m) => m.progress.completed).length;
    const badges = enriched
      .filter((m) => m.progress.completed && m.progress.badgeEarned)
      .map((m) => ({
        moduleNumber: m.moduleNumber,
        badgeName: m.progress.badgeEarned,
        badgeIcon: m.badgeIcon,
      }));

    res.json({
      modules: enriched,
      summary: {
        totalModules: enriched.length,
        completedCount,
        completionPercentage: enriched.length > 0 ? Math.round((completedCount / enriched.length) * 100) : 0,
        badges,
      },
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/learning/progress
exports.submitQuizProgress = async (req, res, next) => {
  try {
    const { moduleNumber, answers } = req.body;
    const mod = await LearningModule.findOne({ moduleNumber: Number(moduleNumber) });

    if (!mod) {
      return res.status(404).json({ message: 'Learning module not found.' });
    }

    if (!Array.isArray(answers) || answers.length !== mod.quiz.length) {
      return res.status(400).json({ message: 'Please answer all quiz questions.' });
    }

    let correctAnswers = 0;
    const results = mod.quiz.map((q, idx) => {
      const isCorrect = Number(answers[idx]) === q.correctIndex;
      if (isCorrect) correctAnswers += 1;
      return {
        question: q.question,
        selectedIndex: Number(answers[idx]),
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
      };
    });

    const totalQuestions = mod.quiz.length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const passed = score >= 60;

    const progress = await QuizProgress.findOneAndUpdate(
      { userId: req.user._id, moduleNumber: mod.moduleNumber },
      {
        userId: req.user._id,
        moduleId: mod._id,
        moduleNumber: mod.moduleNumber,
        completed: passed,
        score,
        correctAnswers,
        totalQuestions,
        badgeEarned: passed ? mod.badgeName : '',
        completedAt: passed ? new Date() : undefined,
      },
      { upsert: true, new: true }
    );

    if (passed && req.user.notificationPreferences?.learningAchievements) {
      const ruleKey = `badge_${mod.moduleNumber}`;
      const existingAlert = await Notification.findOne({ userId: req.user._id, ruleKey });
      if (!existingAlert) {
        await Notification.create({
          userId: req.user._id,
          type: 'learning_achievement',
          title: `Badge Unlocked: ${mod.badgeName}!`,
          message: `You completed Module ${mod.moduleNumber}: ${mod.title} with a ${score}% score.`,
          severity: 'success',
          ruleKey,
        });
      }
    }

    res.json({
      passed,
      score,
      correctAnswers,
      totalQuestions,
      badgeEarned: passed ? mod.badgeName : null,
      results,
      progress,
    });
  } catch (error) {
    next(error);
  }
};
