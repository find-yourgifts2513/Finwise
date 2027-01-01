const Notification = require('../models/Notification');

/**
 * Generates rule-based notifications from real user financial data
 * while avoiding duplicate alerts for the same rule within the same month.
 */
async function evaluateAndCreateNotifications({
  user,
  monthKey,
  monthlyIncome,
  monthlyExpenses,
  budget,
  goals,
  categorySpending,
}) {
  if (!user || !user.notificationPreferences) return;

  const prefs = user.notificationPreferences;
  const created = [];

  const upsertAlert = async (ruleKey, payload) => {
    const existing = await Notification.findOne({ userId: user._id, ruleKey });
    if (!existing) {
      const doc = await Notification.create({
        userId: user._id,
        ruleKey,
        ...payload,
      });
      created.push(doc);
    }
  };

  // 1. Budget Limit Exceeded
  if (prefs.budgetAlerts && budget) {
    const plannedTotal = Object.values(budget.plannedCategories || {}).reduce(
      (sum, v) => sum + (Number(v) || 0),
      0
    );
    if (plannedTotal > 0 && monthlyExpenses > plannedTotal) {
      await upsertAlert(`budget_exceeded_${monthKey}`, {
        type: 'budget_exceeded',
        title: 'Monthly Budget Exceeded',
        message: `Your expenses (${monthlyExpenses.toLocaleString()}) have exceeded your planned budget (${plannedTotal.toLocaleString()}) for ${monthKey}.`,
        severity: 'danger',
      });
    } else if (plannedTotal > 0 && monthlyExpenses >= plannedTotal * 0.85) {
      await upsertAlert(`budget_near_${monthKey}`, {
        type: 'high_spending',
        title: 'Approaching Budget Limit',
        message: `You have used ${Math.round((monthlyExpenses / plannedTotal) * 100)}% of your planned budget for ${monthKey}.`,
        severity: 'warning',
      });
    }
  }

  // 2. High Spending vs Income
  if (prefs.budgetAlerts && monthlyIncome > 0 && monthlyExpenses > monthlyIncome * 0.85) {
    await upsertAlert(`high_spending_${monthKey}`, {
      type: 'high_spending',
      title: 'High Expense-to-Income Ratio',
      message: `Your spending is ${Math.round((monthlyExpenses / monthlyIncome) * 100)}% of your monthly income. Consider reviewing discretionary expenses.`,
      severity: 'warning',
    });
  }

  // 3. Low Savings
  if (prefs.budgetAlerts && monthlyIncome > 0) {
    const savingsRate = ((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100;
    if (savingsRate < 10 && monthlyExpenses > 0) {
      await upsertAlert(`low_savings_${monthKey}`, {
        type: 'low_savings',
        title: 'Low Monthly Savings Rate',
        message: `Your current savings rate is ${Math.max(0, savingsRate).toFixed(1)}%. Try to target at least 20% under the 50/30/20 rule.`,
        severity: 'warning',
      });
    }
  }

  // 4. Upcoming Savings Goals (within 30 days & < 100% funded)
  if (prefs.goalReminders && Array.isArray(goals)) {
    const now = new Date();
    for (const goal of goals) {
      const daysLeft = Math.ceil((new Date(goal.targetDate) - now) / (1000 * 60 * 60 * 24));
      if (daysLeft > 0 && daysLeft <= 30 && goal.currentSavings < goal.targetAmount) {
        const remaining = goal.targetAmount - goal.currentSavings;
        await upsertAlert(`goal_upcoming_${goal._id}_${monthKey}`, {
          type: 'goal_upcoming',
          title: `Goal Deadline Approaching: ${goal.name}`,
          message: `Only ${daysLeft} days left to save ${remaining.toLocaleString()} more for "${goal.name}".`,
          severity: 'info',
        });
      }
    }
  }

  return created;
}

module.exports = { evaluateAndCreateNotifications };
