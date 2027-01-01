const SavingsGoal = require('../models/SavingsGoal');

function enrichGoal(goal) {
  const now = new Date();
  const targetDate = new Date(goal.targetDate);
  const msPerMonth = 1000 * 60 * 60 * 24 * 30.44;
  const monthsRemaining = Math.max(1, Math.ceil((targetDate - now) / msPerMonth));
  const remainingAmount = Math.max(0, goal.targetAmount - goal.currentSavings);
  const monthlySavingsRequired =
    remainingAmount === 0 ? 0 : Math.ceil(remainingAmount / monthsRemaining);
  const progressPercentage = Math.min(
    100,
    Math.round((goal.currentSavings / goal.targetAmount) * 1000) / 10
  );

  return {
    ...goal.toObject(),
    remainingAmount,
    monthsRemaining,
    monthlySavingsRequired,
    progressPercentage,
  };
}

// GET /api/goals
exports.getGoals = async (req, res, next) => {
  try {
    const goals = await SavingsGoal.find({ userId: req.user._id }).sort({ targetDate: 1 });
    res.json({ goals: goals.map(enrichGoal) });
  } catch (error) {
    next(error);
  }
};

// POST /api/goals
exports.createGoal = async (req, res, next) => {
  try {
    const { name, category, targetAmount, currentSavings, targetDate, isDemo } = req.body;
    if (!name || !targetAmount || !targetDate) {
      return res.status(400).json({ message: 'Goal name, target amount, and target date are required.' });
    }
    if (Number(targetAmount) <= 0) {
      return res.status(400).json({ message: 'Target amount must be greater than 0.' });
    }

    const goal = await SavingsGoal.create({
      userId: req.user._id,
      name: name.trim(),
      category: category || 'Other',
      targetAmount: Number(targetAmount),
      currentSavings: Math.max(0, Number(currentSavings) || 0),
      targetDate: new Date(targetDate),
      isDemo: Boolean(isDemo),
    });

    res.status(201).json({ goal: enrichGoal(goal) });
  } catch (error) {
    next(error);
  }
};

// PUT /api/goals/:id
exports.updateGoal = async (req, res, next) => {
  try {
    const goal = await SavingsGoal.findOne({ _id: req.params.id, userId: req.user._id });
    if (!goal) {
      return res.status(404).json({ message: 'Savings goal not found.' });
    }

    const { name, category, targetAmount, currentSavings, targetDate, addAmount } = req.body;
    if (name !== undefined) goal.name = name.trim();
    if (category !== undefined) goal.category = category;
    if (targetAmount !== undefined) goal.targetAmount = Math.max(1, Number(targetAmount));
    if (currentSavings !== undefined) goal.currentSavings = Math.max(0, Number(currentSavings));
    if (addAmount !== undefined) goal.currentSavings = Math.max(0, goal.currentSavings + Number(addAmount));
    if (targetDate !== undefined) goal.targetDate = new Date(targetDate);

    await goal.save();
    res.json({ goal: enrichGoal(goal) });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/goals/:id
exports.deleteGoal = async (req, res, next) => {
  try {
    const goal = await SavingsGoal.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!goal) {
      return res.status(404).json({ message: 'Savings goal not found.' });
    }
    res.json({ message: 'Savings goal deleted.' });
  } catch (error) {
    next(error);
  }
};
