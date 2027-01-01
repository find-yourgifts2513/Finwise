const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');
const SavingsGoal = require('../models/SavingsGoal');
const Notification = require('../models/Notification');
const FinancialHealthHistory = require('../models/FinancialHealthHistory');
const { calculateFinancialHealthScore } = require('../utils/healthScore');
const { evaluateAndCreateNotifications } = require('../utils/notificationEngine');

// GET /api/dashboard/summary
exports.getDashboardSummary = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const now = new Date();
    const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const [allRecentTx, budget, goals] = await Promise.all([
      Transaction.find({ userId, date: { $gte: sixMonthsAgo } }).sort({ date: -1 }),
      Budget.findOne({ userId, month: monthKey }),
      SavingsGoal.find({ userId }),
    ]);

    let monthlyIncomeFromTx = 0;
    let monthlyExpenses = 0;
    const expenseByCategory = {};

    // Build 6-month map for Income vs Expense bar chart & Monthly spending trend
    const monthMap = {};
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleString('en-US', { month: 'short', year: '2-digit' });
      monthMap[key] = { month: key, label, income: 0, expense: 0 };
    }

    for (const tx of allRecentTx) {
      const d = new Date(tx.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      if (monthMap[key]) {
        if (tx.type === 'income') monthMap[key].income += tx.amount;
        else monthMap[key].expense += tx.amount;
      }

      if (d >= startOfMonth) {
        if (tx.type === 'income') {
          monthlyIncomeFromTx += tx.amount;
        } else {
          monthlyExpenses += tx.amount;
          expenseByCategory[tx.category] = (expenseByCategory[tx.category] || 0) + tx.amount;
        }
      }
    }

    const totalMonthlyIncome =
      monthlyIncomeFromTx > 0
        ? monthlyIncomeFromTx
        : budget?.monthlyIncome || req.user.monthlyIncome || 0;

    const availableBalance = totalMonthlyIncome - monthlyExpenses;
    const monthlySavings = Math.max(0, availableBalance);

    const plannedBudgetTotal = budget
      ? Object.values(budget.plannedCategories || {}).reduce((s, v) => s + (Number(v) || 0), 0)
      : 0;

    const effectiveBudget = plannedBudgetTotal > 0 ? plannedBudgetTotal : totalMonthlyIncome * 0.8;
    const budgetUtilization =
      effectiveBudget > 0 ? Math.round((monthlyExpenses / effectiveBudget) * 1000) / 10 : 0;

    const emergencyFundSavings = goals
      .filter((g) => g.category === 'Emergency Fund')
      .reduce((s, g) => s + g.currentSavings, 0);
    const totalGoalSavings = goals.reduce((s, g) => s + g.currentSavings, 0);

    const healthScore = calculateFinancialHealthScore({
      monthlyIncome: totalMonthlyIncome,
      monthlyExpenses,
      plannedBudgetTotal,
      emergencyFundSavings,
      totalGoalSavings,
    });

    // Save or update current month health score history
    await FinancialHealthHistory.findOneAndUpdate(
      { userId, month: monthKey },
      {
        userId,
        month: monthKey,
        overallScore: healthScore.overallScore,
        breakdown: healthScore.breakdown,
      },
      { upsert: true, new: true }
    );

    const healthHistory = await FinancialHealthHistory.find({ userId })
      .sort({ month: 1 })
      .limit(6);

    // Evaluate notification rules
    await evaluateAndCreateNotifications({
      user: req.user,
      monthKey,
      monthlyIncome: totalMonthlyIncome,
      monthlyExpenses,
      budget,
      goals,
      categorySpending: expenseByCategory,
    });

    const recentAlerts = await Notification.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5);

    const expensePieData = Object.entries(expenseByCategory).map(([name, value]) => ({
      name,
      value: Math.round(value * 100) / 100,
    }));

    const recentTransactions = allRecentTx.slice(0, 6);

    const totalGoalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);
    const savingsProgress = {
      totalSaved: totalGoalSavings,
      totalTarget: totalGoalTarget,
      percentage: totalGoalTarget > 0 ? Math.min(100, Math.round((totalGoalSavings / totalGoalTarget) * 100)) : 0,
      goalsCount: goals.length,
    };

    // Smart insights
    const smartInsights = [];
    if (totalMonthlyIncome > 0) {
      const savingsRate = ((monthlySavings / totalMonthlyIncome) * 100).toFixed(1);
      smartInsights.push(
        `You are currently saving ${savingsRate}% of your monthly income (${monthlySavings.toLocaleString()}).`
      );
    } else {
      smartInsights.push('Add your monthly income to unlock personalized budget and savings insights.');
    }

    if (expensePieData.length > 0) {
      const topCat = [...expensePieData].sort((a, b) => b.value - a.value)[0];
      smartInsights.push(
        `Your highest expense category this month is ${topCat.name} (${topCat.value.toLocaleString()}).`
      );
    }

    if (budgetUtilization > 100) {
      smartInsights.push('Your spending has exceeded your planned monthly budget. Review Wants categories.');
    } else if (budgetUtilization > 0) {
      smartInsights.push(`Budget utilization is at ${budgetUtilization}% for this month.`);
    }

    res.json({
      cards: {
        totalMonthlyIncome,
        monthlyExpenses,
        availableBalance,
        monthlySavings,
        budgetUtilization,
        financialHealthScore: healthScore.overallScore,
      },
      healthScore,
      healthHistory,
      charts: {
        incomeVsExpense: Object.values(monthMap),
        expensePieData,
        spendingTrend: Object.values(monthMap).map((m) => ({
          label: m.label,
          spending: m.expense,
        })),
      },
      recentTransactions,
      savingsProgress,
      smartInsights,
      alerts: recentAlerts,
    });
  } catch (error) {
    next(error);
  }
};
