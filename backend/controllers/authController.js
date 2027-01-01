const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');
const SavingsGoal = require('../models/SavingsGoal');
const QuizProgress = require('../models/QuizProgress');
const Notification = require('../models/Notification');
const FinancialHealthHistory = require('../models/FinancialHealthHistory');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'finwise_dev_secret_change_me', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const sanitizeUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  preferredCurrency: user.preferredCurrency,
  monthlyIncome: user.monthlyIncome,
  budgetRule: user.budgetRule,
  notificationPreferences: user.notificationPreferences,
  aiDataConsent: user.aiDataConsent,
  theme: user.theme,
  createdAt: user.createdAt,
});

// POST /api/auth/register
exports.register = async (req, res, next) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;

    if (!fullName || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: 'All registration fields are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match.' });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const user = await User.create({
      fullName: fullName.trim(),
      email: email.toLowerCase().trim(),
      password,
    });

    await Notification.create({
      userId: user._id,
      type: 'info',
      title: 'Welcome to FinWise AI!',
      message: 'Start by setting your monthly income in the Smart Budget Planner or logging your first transaction.',
      severity: 'info',
      ruleKey: 'welcome_message',
    });

    res.status(201).json({
      token: generateToken(user._id),
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    res.json({
      token: generateToken(user._id),
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me
exports.getMe = async (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
};

// PUT /api/auth/profile
exports.updateProfile = async (req, res, next) => {
  try {
    const {
      fullName,
      preferredCurrency,
      monthlyIncome,
      budgetRule,
      notificationPreferences,
      aiDataConsent,
      theme,
    } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found.' });

    if (fullName !== undefined) user.fullName = String(fullName).trim();
    if (preferredCurrency !== undefined) user.preferredCurrency = preferredCurrency;
    if (monthlyIncome !== undefined) user.monthlyIncome = Math.max(0, Number(monthlyIncome) || 0);
    if (budgetRule !== undefined) {
      const needs = Number(budgetRule.needs) || 0;
      const wants = Number(budgetRule.wants) || 0;
      const savings = Number(budgetRule.savings) || 0;
      if (needs + wants + savings !== 100) {
        return res.status(400).json({ message: 'Budget rule percentages (Needs + Wants + Savings) must equal 100%.' });
      }
      user.budgetRule = { needs, wants, savings };
    }
    if (notificationPreferences !== undefined) {
      user.notificationPreferences = {
        ...user.notificationPreferences,
        ...notificationPreferences,
      };
    }
    if (aiDataConsent !== undefined) user.aiDataConsent = Boolean(aiDataConsent);
    if (theme !== undefined && ['light', 'dark'].includes(theme)) user.theme = theme;

    await user.save();
    res.json({ user: sanitizeUser(user), message: 'Profile updated successfully.' });
  } catch (error) {
    next(error);
  }
};

// PUT /api/auth/password
exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new passwords are required.' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters.' });
    }

    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.matchPassword(currentPassword))) {
      return res.status(401).json({ message: 'Current password is incorrect.' });
    }

    user.password = newPassword;
    await user.save();
    res.json({ message: 'Password updated successfully.' });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/export
exports.exportUserData = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const [transactions, budgets, goals, learningProgress] = await Promise.all([
      Transaction.find({ userId }).sort({ date: -1 }),
      Budget.find({ userId }).sort({ month: -1 }),
      SavingsGoal.find({ userId }),
      QuizProgress.find({ userId }),
    ]);

    res.json({
      exportedAt: new Date().toISOString(),
      profile: sanitizeUser(req.user),
      transactions,
      budgets,
      savingsGoals: goals,
      learningProgress,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/auth/account
exports.deleteAccount = async (req, res, next) => {
  try {
    const userId = req.user._id;
    await Promise.all([
      Transaction.deleteMany({ userId }),
      Budget.deleteMany({ userId }),
      SavingsGoal.deleteMany({ userId }),
      QuizProgress.deleteMany({ userId }),
      Notification.deleteMany({ userId }),
      FinancialHealthHistory.deleteMany({ userId }),
      User.findByIdAndDelete(userId),
    ]);

    res.json({ message: 'Account and all associated financial data permanently deleted.' });
  } catch (error) {
    next(error);
  }
};
