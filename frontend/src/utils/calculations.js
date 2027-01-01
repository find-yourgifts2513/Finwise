/**
 * Mathematically accurate financial calculator formulas.
 * All projections are clearly labeled as estimates in the UI.
 */

// 1. Savings Calculator (Monthly recurring deposit + initial balance)
export function calculateSavings({ initialAmount, monthlyDeposit, annualRate, years }) {
  const P = Math.max(0, Number(initialAmount) || 0);
  const PMT = Math.max(0, Number(monthlyDeposit) || 0);
  const r = Math.max(0, Number(annualRate) || 0) / 100 / 12;
  const n = Math.max(1, Math.round((Number(years) || 1) * 12));

  const yearlyData = [];
  let balance = P;
  let totalContributed = P;

  for (let m = 1; m <= n; m++) {
    balance = balance * (1 + r) + PMT;
    totalContributed += PMT;
    if (m % 12 === 0 || m === n) {
      yearlyData.push({
        year: `Yr ${Math.ceil(m / 12)}`,
        contributed: Math.round(totalContributed),
        totalValue: Math.round(balance),
        interestEarned: Math.round(balance - totalContributed),
      });
    }
  }

  return {
    futureValue: Math.round(balance),
    totalContributed: Math.round(totalContributed),
    totalInterest: Math.round(balance - totalContributed),
    yearlyData,
  };
}

// 2. EMI Calculator
export function calculateEMI({ principal, annualRate, tenureMonths }) {
  const P = Math.max(0, Number(principal) || 0);
  const r = Math.max(0, Number(annualRate) || 0) / 100 / 12;
  const N = Math.max(1, Math.round(Number(tenureMonths) || 12));

  let emi = 0;
  if (r === 0) {
    emi = P / N;
  } else {
    const factor = Math.pow(1 + r, N);
    emi = (P * r * factor) / (factor - 1);
  }

  const totalPayment = emi * N;
  const totalInterest = totalPayment - P;

  return {
    emi: Math.round(emi),
    totalPayment: Math.round(totalPayment),
    totalInterest: Math.round(totalInterest),
    principal: Math.round(P),
    chartData: [
      { name: 'Principal', value: Math.round(P) },
      { name: 'Total Interest', value: Math.round(totalInterest) },
    ],
  };
}

// 3. Simple Interest Calculator
export function calculateSimpleInterest({ principal, annualRate, years }) {
  const P = Math.max(0, Number(principal) || 0);
  const R = Math.max(0, Number(annualRate) || 0);
  const T = Math.max(1, Number(years) || 1);

  const yearlyData = [];
  for (let y = 1; y <= Math.ceil(T); y++) {
    const tCurr = Math.min(y, T);
    const interest = (P * R * tCurr) / 100;
    yearlyData.push({
      year: `Yr ${y}`,
      principal: Math.round(P),
      interest: Math.round(interest),
      total: Math.round(P + interest),
    });
  }

  const totalInterest = (P * R * T) / 100;
  return {
    principal: Math.round(P),
    totalInterest: Math.round(totalInterest),
    totalAmount: Math.round(P + totalInterest),
    yearlyData,
  };
}

// 4. Compound Interest Calculator
export function calculateCompoundInterest({ principal, annualRate, years, frequency = 1 }) {
  const P = Math.max(0, Number(principal) || 0);
  const r = Math.max(0, Number(annualRate) || 0) / 100;
  const T = Math.max(1, Number(years) || 1);
  const n = Math.max(1, Number(frequency) || 1);

  const yearlyData = [];
  for (let y = 1; y <= Math.ceil(T); y++) {
    const tCurr = Math.min(y, T);
    const amount = P * Math.pow(1 + r / n, n * tCurr);
    yearlyData.push({
      year: `Yr ${y}`,
      principal: Math.round(P),
      interest: Math.round(amount - P),
      total: Math.round(amount),
    });
  }

  const finalAmount = P * Math.pow(1 + r / n, n * T);
  return {
    principal: Math.round(P),
    totalInterest: Math.round(finalAmount - P),
    totalAmount: Math.round(finalAmount),
    yearlyData,
  };
}

// 5. SIP Calculator
export function calculateSIP({ monthlyInvestment, annualRate, years }) {
  const P = Math.max(0, Number(monthlyInvestment) || 0);
  const i = Math.max(0, Number(annualRate) || 0) / 100 / 12;
  const n = Math.max(1, Math.round((Number(years) || 1) * 12));

  const yearlyData = [];
  for (let y = 1; y <= Math.ceil(n / 12); y++) {
    const months = Math.min(y * 12, n);
    const invested = P * months;
    const fv = i === 0 ? invested : P * ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
    yearlyData.push({
      year: `Yr ${y}`,
      invested: Math.round(invested),
      estimatedValue: Math.round(fv),
      gains: Math.round(fv - invested),
    });
  }

  const totalInvested = P * n;
  const futureValue = i === 0 ? totalInvested : P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);

  return {
    totalInvested: Math.round(totalInvested),
    estimatedReturns: Math.round(futureValue - totalInvested),
    futureValue: Math.round(futureValue),
    yearlyData,
  };
}

// 6. Emergency Fund Calculator
export function calculateEmergencyFund({ monthlyEssentials, monthsCoverage = 6, currentSavings = 0 }) {
  const essentials = Math.max(0, Number(monthlyEssentials) || 0);
  const months = Math.max(1, Number(monthsCoverage) || 6);
  const current = Math.max(0, Number(currentSavings) || 0);

  const recommendedTarget = essentials * months;
  const shortfall = Math.max(0, recommendedTarget - current);
  const coverageMonths = essentials > 0 ? Math.round((current / essentials) * 10) / 10 : 0;

  return {
    recommendedTarget: Math.round(recommendedTarget),
    currentSavings: Math.round(current),
    shortfall: Math.round(shortfall),
    coverageMonths,
    chartData: [
      { name: 'Saved', value: Math.round(Math.min(current, recommendedTarget)) },
      { name: 'Remaining Needed', value: Math.round(shortfall) },
    ],
  };
}
