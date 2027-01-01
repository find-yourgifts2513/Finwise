const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');

const CATEGORY_MAP = {
  rent: 'Rent',
  food: 'Food',
  transportation: 'Travel',
  education: 'Education',
  shopping: 'Shopping',
  entertainment: 'Entertainment',
  healthcare: 'Healthcare',
  bills: 'Utilities',
  others: 'Others',
};

const getCurrentMonthKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
};

async function buildBudgetSummary(userId, budget, monthKey) {
  const [year, mon] = monthKey.split('-').map(Number);
  const startDate = new Date(year, mon - 1, 1);
  const endDate = new Date(year, mon, 0, 23, 59, 59, 999);

  const transactions = await Transaction.find({
    userId,
    date: { $gte: startDate, $lte: endDate },
  });

  const actualByCategory = {
    Rent: 0,
    Food: 0,
    Travel: 0,
    Education: 0,
    Shopping: 0,
    Entertainment: 0,
    Healthcare: 0,
    Utilities: 0,
    Others: 0,
  };

  let actualIncomeFromTx = 0;
  let totalActualExpenses = 0;

  for (const tx of transactions) {
    if (tx.type === 'income') {
      actualIncomeFromTx += tx.amount;
    } else {
      totalActualExpenses += tx.amount;
      if (actualByCategory[tx.category] !== undefined) {
        actualByCategory[tx.category] += tx.amount;
      } else {
        actualByCategory.Others += tx.amount;
      }
    }
  }

  const income = budget?.monthlyIncome || actualIncomeFromTx || 0;
  const rule = budget?.rule || { needs: 50, wants: 30, savings: 20 };

  const recommended = {
    needs: Math.round((income * rule.needs) / 100),
    wants: Math.round((income * rule.wants) / 100),
    savings: Math.round((income * rule.savings) / 100),
  };

  const plannedCategories = budget?.plannedCategories || {
    rent: 0,
    food: 0,
    transportation: 0,
    education: 0,
    shopping: 0,
    entertainment: 0,
    healthcare: 0,
    bills: 0,
    others: 0,
  };

  const categoryComparison = Object.entries(CATEGORY_MAP).map(([key, txCat]) => {
    const planned = Number(plannedCategories[key]) || 0;
    const actual = Math.round((actualByCategory[txCat] || 0) * 100) / 100;
    const remaining = planned - actual;
    const utilization = planned > 0 ? Math.round((actual / planned) * 100) : actual > 0 ? 100 : 0;
    return {
      key,
      label: key.charAt(0).toUpperCase() + key.slice(1),
      txCategory: txCat,
      planned,
      actual,
      remaining,
      utilization,
      exceeded: planned > 0 && actual > planned,
    };
  });

  const totalPlanned = categoryComparison.reduce((sum, c) => sum + c.planned, 0);
  const remainingIncome = income - totalActualExpenses;

  const warnings = categoryComparison
    .filter((c) => c.exceeded)
    .map((c) => `${c.label} spending (${c.actual}) exceeded your planned limit (${c.planned}).`);

  const opportunities = [];
  const wantsActual =
    actualByCategory.Shopping + actualByCategory.Entertainment + actualByCategory.Others;
  if (income > 0 && wantsActual > recommended.wants) {
    opportunities.push(
      `Your Wants spending is ${wantsActual.toLocaleString()}, above your ${rule.wants}% target (${recommended.wants.toLocaleString()}). Trimming 15% could boost savings.`
    );
  }
  if (totalPlanned > income && income > 0) {
    opportunities.push(
      `Your total planned category budgets (${totalPlanned.toLocaleString()}) exceed your monthly income (${income.toLocaleString()}).`
    );
  }
  if (opportunities.length === 0 && income > 0) {
    opportunities.push(
      `You can allocate up to ${recommended.savings.toLocaleString()} (${rule.savings}%) toward your savings goals this month.`
    );
  }

  return {
    budget,
    month: monthKey,
    income,
    rule,
    recommended,
    totalPlanned,
    totalActualExpenses,
    remainingIncome,
    categoryComparison,
    warnings,
    opportunities,
  };
}

// GET /api/budgets
exports.getBudget = async (req, res, next) => {
  try {
    const monthKey = req.query.month || getCurrentMonthKey();
    const budget = await Budget.findOne({ userId: req.user._id, month: monthKey });
    const summary = await buildBudgetSummary(req.user._id, budget, monthKey);
    res.json(summary);
  } catch (error) {
    next(error);
  }
};

// POST /api/budgets
exports.createOrUpdateBudget = async (req, res, next) => {
  try {
    const monthKey = req.body.month || getCurrentMonthKey();
    const monthlyIncome = Math.max(0, Number(req.body.monthlyIncome) || 0);
    const rule = req.body.rule || { needs: 50, wants: 30, savings: 20 };

    const needs = Number(rule.needs) || 0;
    const wants = Number(rule.wants) || 0;
    const savings = Number(rule.savings) || 0;

    if (needs + wants + savings !== 100) {
      return res.status(400).json({ message: 'Budget rule percentages must add up to 100%.' });
    }

    const rawCats = req.body.plannedCategories || {};
    const plannedCategories = {};
    for (const key of Object.keys(CATEGORY_MAP)) {
      plannedCategories[key] = Math.max(0, Number(rawCats[key]) || 0);
    }

    const budget = await Budget.findOneAndUpdate(
      { userId: req.user._id, month: monthKey },
      {
        userId: req.user._id,
        month: monthKey,
        monthlyIncome,
        rule: { needs, wants, savings },
        plannedCategories,
      },
      { upsert: true, new: true, runValidators: true }
    );

    const summary = await buildBudgetSummary(req.user._id, budget, monthKey);
    res.status(201).json(summary);
  } catch (error) {
    next(error);
  }
};

// PUT /api/budgets/:id
exports.updateBudgetById = async (req, res, next) => {
  try {
    const budget = await Budget.findOne({ _id: req.params.id, userId: req.user._id });
    if (!budget) {
      return res.status(404).json({ message: 'Budget not found.' });
    }

    if (req.body.monthlyIncome !== undefined) {
      budget.monthlyIncome = Math.max(0, Number(req.body.monthlyIncome) || 0);
    }
    if (req.body.rule) {
      const { needs = 50, wants = 30, savings = 20 } = req.body.rule;
      if (Number(needs) + Number(wants) + Number(savings) !== 100) {
        return res.status(400).json({ message: 'Budget rule percentages must add up to 100%.' });
      }
      budget.rule = { needs: Number(needs), wants: Number(wants), savings: Number(savings) };
    }
    if (req.body.plannedCategories) {
      for (const key of Object.keys(CATEGORY_MAP)) {
        if (req.body.plannedCategories[key] !== undefined) {
          budget.plannedCategories[key] = Math.max(0, Number(req.body.plannedCategories[key]) || 0);
        }
      }
    }

    await budget.save();
    const summary = await buildBudgetSummary(req.user._id, budget, budget.month);
    res.json(summary);
  } catch (error) {
    next(error);
  }
};
