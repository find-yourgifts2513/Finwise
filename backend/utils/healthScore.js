/**
 * Calculates an educational Financial Health Score (0-100) using transparent,
 * explainable factors. Handles missing financial information fairly without
 * unfairly penalizing new users who haven't entered data yet.
 *
 * Factors (25 points each = 100 max):
 * 1. Savings Rate Score (0-25): Target >= 20% of monthly income.
 * 2. Budget Adherence Score (0-25): Staying within planned budget / <= 80% utilization.
 * 3. Expense-to-Income Ratio Score (0-25): Lower expense ratio yields higher score.
 * 4. Emergency Savings Progress Score (0-25): Emergency fund or total goal savings vs 3-month expenses.
 */
function calculateFinancialHealthScore({
  monthlyIncome = 0,
  monthlyExpenses = 0,
  plannedBudgetTotal = 0,
  emergencyFundSavings = 0,
  totalGoalSavings = 0,
}) {
  const hasIncome = monthlyIncome > 0;
  const hasExpenses = monthlyExpenses > 0;
  const hasBudget = plannedBudgetTotal > 0;
  const hasGoals = emergencyFundSavings > 0 || totalGoalSavings > 0;

  // Fair baseline when user has no data yet
  if (!hasIncome && !hasExpenses && !hasBudget && !hasGoals) {
    return {
      overallScore: 50,
      hasEnoughData: false,
      label: 'Getting Started',
      disclaimer:
        'This is an educational budgeting indicator, not a credit score or official financial assessment.',
      breakdown: {
        savingsRateScore: 12,
        budgetAdherenceScore: 13,
        expenseRatioScore: 13,
        emergencyFundScore: 12,
      },
      suggestions: [
        'Add your monthly income in the Budget Planner or record an income transaction to unlock personalized scoring.',
        'Log your daily expenses to see your real expense-to-income ratio.',
        'Create an Emergency Fund goal to track your financial safety net.',
      ],
    };
  }

  // 1. Savings Rate Score (0-25)
  let savingsRateScore = 12; // neutral if income missing
  const monthlySavings = Math.max(0, monthlyIncome - monthlyExpenses);
  const savingsRate = hasIncome ? (monthlySavings / monthlyIncome) * 100 : 0;

  if (hasIncome) {
    if (savingsRate >= 25) savingsRateScore = 25;
    else if (savingsRate >= 20) savingsRateScore = 22;
    else if (savingsRate >= 10) savingsRateScore = 16;
    else if (savingsRate > 0) savingsRateScore = 10;
    else savingsRateScore = 3;
  }

  // 2. Budget Adherence Score (0-25)
  let budgetAdherenceScore = 13; // neutral if no budget set
  const referenceBudget = hasBudget ? plannedBudgetTotal : hasIncome ? monthlyIncome * 0.8 : 0;
  const budgetUtilization = referenceBudget > 0 ? (monthlyExpenses / referenceBudget) * 100 : 0;

  if (referenceBudget > 0) {
    if (budgetUtilization <= 75) budgetAdherenceScore = 25;
    else if (budgetUtilization <= 90) budgetAdherenceScore = 21;
    else if (budgetUtilization <= 100) budgetAdherenceScore = 16;
    else if (budgetUtilization <= 115) budgetAdherenceScore = 9;
    else budgetAdherenceScore = 4;
  }

  // 3. Expense-to-Income Ratio Score (0-25)
  let expenseRatioScore = 13;
  const expenseRatio = hasIncome ? (monthlyExpenses / monthlyIncome) * 100 : 0;

  if (hasIncome) {
    if (expenseRatio <= 60) expenseRatioScore = 25;
    else if (expenseRatio <= 75) expenseRatioScore = 20;
    else if (expenseRatio <= 85) expenseRatioScore = 14;
    else if (expenseRatio <= 100) expenseRatioScore = 8;
    else expenseRatioScore = 2;
  }

  // 4. Emergency Savings Progress Score (0-25)
  let emergencyFundScore = 10;
  const targetEmergency = monthlyExpenses > 0 ? monthlyExpenses * 3 : monthlyIncome > 0 ? monthlyIncome * 2 : 0;
  const effectiveEmergency = emergencyFundSavings > 0 ? emergencyFundSavings : totalGoalSavings * 0.5;

  if (targetEmergency > 0) {
    const coverage = effectiveEmergency / targetEmergency;
    if (coverage >= 1) emergencyFundScore = 25;
    else if (coverage >= 0.6) emergencyFundScore = 20;
    else if (coverage >= 0.3) emergencyFundScore = 14;
    else if (coverage > 0) emergencyFundScore = 9;
    else emergencyFundScore = 4;
  } else if (effectiveEmergency > 0) {
    emergencyFundScore = 18;
  }

  const overallScore = Math.min(
    100,
    Math.max(0, Math.round(savingsRateScore + budgetAdherenceScore + expenseRatioScore + emergencyFundScore))
  );

  let label = 'Needs Attention';
  if (overallScore >= 80) label = 'Excellent';
  else if (overallScore >= 65) label = 'Good';
  else if (overallScore >= 45) label = 'Fair';

  const suggestions = [];
  if (!hasIncome) {
    suggestions.push('Set your monthly income to get an accurate savings rate and expense ratio.');
  } else if (savingsRate < 20) {
    suggestions.push(
      `Your current savings rate is ${savingsRate.toFixed(1)}%. Aim for at least 20% using the 50/30/20 rule.`
    );
  }
  if (!hasBudget) {
    suggestions.push('Set category limits in the Smart Budget Planner to track budget adherence.');
  } else if (budgetUtilization > 100) {
    suggestions.push(
      `You have utilized ${budgetUtilization.toFixed(0)}% of your planned budget. Review non-essential Wants categories.`
    );
  }
  if (hasIncome && expenseRatio > 80) {
    suggestions.push('Your expenses exceed 80% of your income. Look for recurring subscriptions or dining costs to trim.');
  }
  if (emergencyFundScore < 15) {
    suggestions.push('Build an emergency fund covering at least 3 months of essential expenses.');
  }
  if (suggestions.length === 0) {
    suggestions.push('Great discipline! Keep automating your monthly savings and reviewing goals quarterly.');
  }

  return {
    overallScore,
    hasEnoughData: hasIncome || hasExpenses,
    label,
    disclaimer:
      'This is an educational budgeting indicator, not a credit score or official financial assessment.',
    breakdown: {
      savingsRateScore,
      budgetAdherenceScore,
      expenseRatioScore,
      emergencyFundScore,
    },
    metrics: {
      savingsRate: Number(savingsRate.toFixed(1)),
      budgetUtilization: Number(budgetUtilization.toFixed(1)),
      expenseRatio: Number(expenseRatio.toFixed(1)),
    },
    suggestions,
  };
}

module.exports = { calculateFinancialHealthScore };
