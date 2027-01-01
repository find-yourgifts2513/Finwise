/**
 * Rule-based intelligent financial literacy & budgeting assistant fallback.
 * Used when no external AI API key is configured or when the external API fails.
 * Always distinguishes educational information from professional financial advice,
 * never guarantees investment returns, and never asks for sensitive credentials.
 */

const DISCLAIMER =
  '\n\n---\n*Educational Note: This is general financial literacy information, not certified professional financial advice. FinWise AI never guarantees investment returns and will never ask for bank passwords, OTPs, or PINs.*';

function formatCurrency(amount, currency = 'INR') {
  const symbols = { INR: '₹', USD: '$', EUR: '€', GBP: '£' };
  const sym = symbols[currency] || '₹';
  return `${sym}${Number(amount || 0).toLocaleString('en-IN')}`;
}

function generateFallbackResponse(message, userContext = null) {
  const text = (message || '').toLowerCase().trim();
  const currency = userContext?.currency || 'INR';

  // Safety check: refuse credential-related prompts or warn user
  if (
    text.includes('otp') ||
    text.includes('pin') ||
    text.includes('password') ||
    text.includes('cvv')
  ) {
    return (
      'For your security, please **never share bank passwords, OTPs, PINs, or CVV numbers** with any app or chatbot, including FinWise Assistant. ' +
      'FinWise AI only uses manual transaction entries and never connects to your bank credentials.' +
      DISCLAIMER
    );
  }

  // Personalized context snippet if user authorized sharing their data
  let personalSnippet = '';
  if (userContext && userContext.authorized) {
    const { monthlyIncome, monthlyExpenses, savingsRate, topCategory } = userContext;
    if (monthlyIncome > 0) {
      const savings = Math.max(0, monthlyIncome - monthlyExpenses);
      personalSnippet =
        `\n\n**Based on your authorized FinWise summary:**\n` +
        `- Monthly Income: **${formatCurrency(monthlyIncome, currency)}**\n` +
        `- Monthly Expenses: **${formatCurrency(monthlyExpenses, currency)}**\n` +
        `- Current Monthly Savings: **${formatCurrency(savings, currency)}** (${savingsRate}%)\n` +
        (topCategory ? `- Highest Spending Category: **${topCategory}**\n` : '');
    }
  }

  // Specific salary / saving amount extraction
  const amountMatch = text.match(/(\d[\d,]*)/);
  const extractedNum = amountMatch ? Number(amountMatch[1].replace(/,/g, '')) : null;

  // Topic 1: Managing a specific salary (e.g. "How should I manage a 25,000 salary?")
  if (text.includes('salary') || (text.includes('manage') && extractedNum)) {
    const salary = extractedNum || 25000;
    const needs = Math.round(salary * 0.5);
    const wants = Math.round(salary * 0.3);
    const savings = Math.round(salary * 0.2);

    return (
      `### Smart Plan for a ${formatCurrency(salary, currency)} Monthly Salary\n\n` +
      `A great starting framework is the **50/30/20 Budget Rule**:\n` +
      `- **50% Needs (${formatCurrency(needs, currency)}):** Rent, groceries, utilities, commuting, and essential bills.\n` +
      `- **30% Wants (${formatCurrency(wants, currency)}):** Dining out, entertainment, shopping, and hobbies.\n` +
      `- **20% Savings & Goals (${formatCurrency(savings, currency)}):** Emergency fund first, then long-term goals or beginner investments.\n\n` +
      `**Actionable Steps:**\n` +
      `1. **Pay yourself first:** Move ${formatCurrency(savings, currency)} into a separate savings account on salary day.\n` +
      `2. **Track every expense:** Log daily spending in FinWise's Expense Tracker to spot hidden leaks.\n` +
      `3. **Build a buffer:** Aim for 3–6 months of essential expenses in an emergency fund.` +
      personalSnippet +
      DISCLAIMER
    );
  }

  // Topic 2: Saving a target amount (e.g., "How can I save 5,000 every month?")
  if (text.includes('save') && (text.includes('month') || extractedNum)) {
    const target = extractedNum || 5000;
    const daily = Math.round(target / 30);
    return (
      `### How to Save ${formatCurrency(target, currency)} Every Month\n\n` +
      `Saving ${formatCurrency(target, currency)}/month equals roughly **${formatCurrency(daily, currency)} per day**.\n\n` +
      `**5 Practical Ways to Reach This Goal:**\n` +
      `1. **Automate on Day 1:** Treat savings like a fixed bill—transfer ${formatCurrency(target, currency)} right when you receive income.\n` +
      `2. **24-Hour Rule:** Wait 24 hours before making any non-essential online purchase.\n` +
      `3. **Audit Subscriptions & Dining:** Cutting 2–3 impulse food deliveries or unused subscriptions often frees up ${formatCurrency(Math.round(target * 0.4), currency)}+.\n` +
      `4. **Use Smart Goals:** Create a dedicated goal in FinWise's **Savings Goals** page to watch your progress bar grow.\n` +
      `5. **Track Leaks:** Review your top expense category weekly.` +
      personalSnippet +
      DISCLAIMER
    );
  }

  // Topic 3: Compound Interest
  if (text.includes('compound')) {
    return (
      `### Compound Interest in Simple Words\n\n` +
      `**Compound interest** means earning **"interest on your interest"**—not just on the original money you saved.\n\n` +
      `**Simple Example:**\n` +
      `- Suppose you save **${formatCurrency(10000, currency)}** at **10% per year**.\n` +
      `- **Year 1:** You earn ${formatCurrency(1000, currency)} → Total = **${formatCurrency(11000, currency)}**.\n` +
      `- **Year 2:** You earn 10% on ${formatCurrency(11000, currency)} (${formatCurrency(1100, currency)}) → Total = **${formatCurrency(12100, currency)}**.\n` +
      `- Over 10–20 years, this snowball effect grows much faster than **simple interest**, which only pays ${formatCurrency(1000, currency)} every year.\n\n` +
      `Try FinWise's **Compound Interest Calculator** to experiment with your own numbers!` +
      personalSnippet +
      DISCLAIMER
    );
  }

  // Topic 4: Simple Interest
  if (text.includes('simple interest')) {
    return (
      `### Simple Interest Explained\n\n` +
      `**Simple Interest** is calculated only on the original principal amount: \`SI = (P × R × T) / 100\`.\n\n` +
      `**Example:** ${formatCurrency(10000, currency)} at 8% for 3 years = \`(10000 × 8 × 3) / 100\` = **${formatCurrency(2400, currency)}**.\n` +
      `Short-term personal or vehicle loans often illustrate simple interest concepts, whereas long-term wealth building relies on compound interest.` +
      DISCLAIMER
    );
  }

  // Topic 5: Emergency Fund
  if (text.includes('emergency')) {
    return (
      `### Why an Emergency Fund Is Essential\n\n` +
      `An **emergency fund** is cash set aside strictly for unexpected life events—such as medical bills, job loss, or urgent home/vehicle repairs.\n\n` +
      `**How Much Should You Aim For?**\n` +
      `- **Starter Goal:** 1 month of essential expenses.\n` +
      `- **Recommended Goal:** **3 to 6 months** of essential expenses (rent, groceries, bills, EMIs).\n\n` +
      `**Why It Matters:** Without an emergency fund, a sudden expense forces you into high-interest credit card debt or personal loans. ` +
      `You can use FinWise's **Emergency Fund Calculator** to find your exact target.` +
      personalSnippet +
      DISCLAIMER
    );
  }

  // Topic 6: Students reducing expenses
  if (text.includes('student') || text.includes('unnecessary') || text.includes('reduce')) {
    return (
      `### How Students Can Reduce Unnecessary Expenses\n\n` +
      `1. **Track Small Daily Spends:** Coffee, snacks, and cab rides add up fast—log them for 14 days to see the real total.\n` +
      `2. **Use Student Discounts:** Always check for student pricing on software, transit, and streaming.\n` +
      `3. **Meal Prep & Shared Cooking:** Cooking 4–5 days a week instead of ordering food can cut food costs by 40%.\n` +
      `4. **Buy Used / Digital Textbooks:** Rent or buy second-hand books whenever possible.\n` +
      `5. **Set a Weekly Cash/UPI Limit:** Give yourself a fixed weekly "Wants" allowance.` +
      personalSnippet +
      DISCLAIMER
    );
  }

  // Topic 7: Inflation
  if (text.includes('inflation') || text.includes('purchasing power')) {
    return (
      `### Understanding Inflation & Purchasing Power\n\n` +
      `**Inflation** is the gradual rise in prices over time, which reduces what the same amount of money can buy (**purchasing power**).\n\n` +
      `**Example:** If inflation is **6% per year**, an item costing ${formatCurrency(1000, currency)} today will cost about **${formatCurrency(1060, currency)}** next year. ` +
      `Keeping all long-term savings in 0% cash means your money loses purchasing power over time.` +
      DISCLAIMER
    );
  }

  // Topic 8: Debt / Loans / EMI
  if (text.includes('debt') || text.includes('loan') || text.includes('emi') || text.includes('credit')) {
    return (
      `### Smart Debt & Loan Management\n\n` +
      `- **Good vs. High-Cost Debt:** Education or home loans build long-term value, while high-interest credit card balances (24%–42% APR) drain wealth.\n` +
      `- **EMI Rule of Thumb:** Try to keep total monthly EMIs below **30%–35%** of your net monthly income.\n` +
      `- **Payoff Strategies:** Use the **Avalanche Method** (pay highest-interest debt first) to save the most money, or the **Snowball Method** (smallest balance first) for quick motivation.` +
      personalSnippet +
      DISCLAIMER
    );
  }

  // Topic 9: Investing basics
  if (text.includes('invest') || text.includes('sip') || text.includes('mutual fund') || text.includes('stock')) {
    return (
      `### Beginner's Guide to Investing Concepts\n\n` +
      `Before investing, make sure you have a basic **emergency fund** and no high-interest debt.\n\n` +
      `**Key Principles:**\n` +
      `- **Diversification:** Don't put all your money into one asset.\n` +
      `- **SIP (Systematic Investment Plan):** Investing a fixed amount regularly helps average out market ups and downs.\n` +
      `- **Risk vs. Horizon:** Short-term goals (< 3 years) belong in safer instruments; long-term goals (5+ years) can tolerate market fluctuations.\n` +
      `- **Note:** Market investments carry risk and returns are never guaranteed.` +
      personalSnippet +
      DISCLAIMER
    );
  }

  // Topic 10: Budget / General
  return (
    `### FinWise Assistant — Here to Help!\n\n` +
    `I can help you understand:\n` +
    `- **Budgeting:** 50/30/20 rule, managing salaries, and cutting unnecessary spending\n` +
    `- **Saving:** Building emergency funds and hitting monthly savings targets\n` +
    `- **Core Concepts:** Simple & compound interest, inflation, loans/EMIs, and beginner investing\n\n` +
    `Try asking: *"How should I manage a ${formatCurrency(25000, currency)} salary?"* or *"Explain compound interest in simple words."*` +
    personalSnippet +
    DISCLAIMER
  );
}

module.exports = { generateFallbackResponse };
