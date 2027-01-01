const Transaction = require('../models/Transaction');

// GET /api/transactions
exports.getTransactions = async (req, res, next) => {
  try {
    const { type, category, startDate, endDate, search } = req.query;
    const filter = { userId: req.user._id };

    if (type && ['income', 'expense'].includes(type)) {
      filter.type = type;
    }
    if (category && category !== 'All') {
      filter.category = category;
    }
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        filter.date.$lte = end;
      }
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ description: regex }, { category: regex }];
    }

    const transactions = await Transaction.find(filter).sort({ date: -1, createdAt: -1 });

    // Calculate daily, weekly, monthly expense totals from all user's expenses
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(startOfDay);
    startOfWeek.setDate(startOfDay.getDate() - startOfDay.getDay());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const allMonthExpenses = await Transaction.find({
      userId: req.user._id,
      type: 'expense',
      date: { $gte: startOfMonth },
    });

    let dailySpending = 0;
    let weeklySpending = 0;
    let monthlySpending = 0;
    const categoryTotals = {};

    for (const tx of allMonthExpenses) {
      const txDate = new Date(tx.date);
      monthlySpending += tx.amount;
      if (txDate >= startOfWeek) weeklySpending += tx.amount;
      if (txDate >= startOfDay) dailySpending += tx.amount;
      categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + tx.amount;
    }

    const breakdown = Object.entries(categoryTotals).map(([name, value]) => ({
      name,
      value: Math.round(value * 100) / 100,
    }));

    res.json({
      transactions,
      stats: {
        dailySpending,
        weeklySpending,
        monthlySpending,
        breakdown,
      },
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/transactions
exports.createTransaction = async (req, res, next) => {
  try {
    const { type, amount, category, description, date, isDemo } = req.body;

    if (!type || !['income', 'expense'].includes(type)) {
      return res.status(400).json({ message: 'Valid transaction type (income or expense) is required.' });
    }
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than 0.' });
    }
    if (!category || !category.trim()) {
      return res.status(400).json({ message: 'Category is required.' });
    }

    const transaction = await Transaction.create({
      userId: req.user._id,
      type,
      amount: numAmount,
      category: category.trim(),
      description: (description || '').trim(),
      date: date ? new Date(date) : new Date(),
      isDemo: Boolean(isDemo),
    });

    res.status(201).json({ transaction });
  } catch (error) {
    next(error);
  }
};

// PUT /api/transactions/:id
exports.updateTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found.' });
    }

    const { type, amount, category, description, date } = req.body;
    if (type && ['income', 'expense'].includes(type)) transaction.type = type;
    if (amount !== undefined) {
      const numAmount = Number(amount);
      if (!numAmount || numAmount <= 0) {
        return res.status(400).json({ message: 'Amount must be greater than 0.' });
      }
      transaction.amount = numAmount;
    }
    if (category) transaction.category = category.trim();
    if (description !== undefined) transaction.description = String(description).trim();
    if (date) transaction.date = new Date(date);

    await transaction.save();
    res.json({ transaction });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/transactions/:id
exports.deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found.' });
    }

    res.json({ message: 'Transaction deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
