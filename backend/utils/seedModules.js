const LearningModule = require('../models/LearningModule');

const MODULES_DATA = [
  {
    moduleNumber: 1,
    title: 'Introduction to Financial Literacy',
    summary: 'Learn what financial literacy means and why everyday money decisions shape your freedom and peace of mind.',
    level: 'Beginner',
    estimatedMinutes: 5,
    badgeName: 'Money Explorer',
    badgeIcon: 'Compass',
    explanation:
      'Financial literacy is the ability to understand and effectively use everyday money skills—earning, budgeting, saving, borrowing, and protecting your money. Being financially literate helps you avoid unnecessary debt, prepare for emergencies, and reach life goals with confidence.',
    realLifeExample:
      'Two friends earn ₹30,000/month. Riya tracks her spending, saves ₹6,000 first, and avoids impulse EMIs. Aman spends without a plan and runs out of cash by day 20. After 1 year, Riya has ₹72,000+ saved while Aman relies on credit.',
    keyTerms: [
      { term: 'Financial Literacy', definition: 'The knowledge and skills needed to make informed and effective money decisions.' },
      { term: 'Net Worth', definition: 'Total assets you own minus total debts you owe.' },
      { term: 'Cash Flow', definition: 'The movement of money into (income) and out of (expenses) your life.' },
    ],
    interactiveCards: [
      { front: 'What is the #1 habit of financially confident people?', back: 'Tracking where their money goes and paying themselves (saving) first.' },
      { front: 'Does financial literacy require a high salary?', back: 'No! Good money habits matter at every income level—even student pocket money.' },
    ],
    quiz: [
      {
        question: 'Which statement best describes financial literacy?',
        options: ['Knowing how to day-trade stocks', 'Understanding how to earn, budget, save, and manage money', 'Having multiple credit cards'],
        correctIndex: 1,
        explanation: 'Financial literacy covers everyday money management: budgeting, saving, borrowing wisely, and planning.',
      },
      {
        question: 'What is Net Worth?',
        options: ['Your monthly salary', 'Total assets minus total liabilities (debts)', 'Your bank account balance only'],
        correctIndex: 1,
        explanation: 'Net worth measures what you own minus what you owe.',
      },
      {
        question: 'When is the best time to start learning financial literacy?',
        options: ['Only after retirement', 'As early as possible—even as a student', 'Only after earning ₹1,00,000/month'],
        correctIndex: 1,
        explanation: 'Starting early gives your habits and savings more time to grow.',
      },
    ],
  },
  {
    moduleNumber: 2,
    title: 'Understanding Income and Expenses',
    summary: 'Distinguish between gross vs. net income and fixed vs. variable expenses.',
    level: 'Beginner',
    estimatedMinutes: 5,
    badgeName: 'Cashflow Tracker',
    badgeIcon: 'ArrowLeftRight',
    explanation:
      'Income is money you receive (salary, freelance, allowance). Expenses are money you spend. Expenses fall into two main types: Fixed expenses (rent, school fees, subscriptions) stay mostly the same each month, while Variable expenses (groceries, dining, travel, shopping) change based on your choices.',
    realLifeExample:
      'If your gross salary is ₹40,000 but ₹3,500 is deducted for taxes/PF, your take-home (net) income is ₹36,500. Always build your budget around net income, never gross.',
    keyTerms: [
      { term: 'Net Income', definition: 'Take-home pay after taxes and mandatory deductions.' },
      { term: 'Fixed Expenses', definition: 'Predictable recurring costs like rent or loan EMIs.' },
      { term: 'Variable Expenses', definition: 'Flexible costs like dining out, shopping, or entertainment.' },
    ],
    interactiveCards: [
      { front: 'Gross Income vs. Net Income', back: 'Gross is before deductions; Net is what actually lands in your bank account.' },
      { front: 'Which expenses are easiest to reduce quickly?', back: 'Variable expenses like impulse shopping, food delivery, and unused subscriptions.' },
    ],
    quiz: [
      {
        question: 'Which income figure should you use to plan your monthly budget?',
        options: ['Gross income', 'Net (take-home) income', 'Expected bonus'],
        correctIndex: 1,
        explanation: 'Net income is the actual cash available to spend and save.',
      },
      {
        question: 'Which of these is a Fixed Expense?',
        options: ['Weekend movie tickets', 'Monthly apartment rent', 'Festival shopping'],
        correctIndex: 1,
        explanation: 'Rent stays consistent each month, making it a fixed expense.',
      },
      {
        question: 'Why track small daily expenses like ₹50 snacks?',
        options: ['To feel guilty', 'Small leaks add up to thousands over a month', 'Banks require it'],
        correctIndex: 1,
        explanation: '₹100/day on small impulse buys equals ₹3,000/month or ₹36,000/year.',
      },
    ],
  },
  {
    moduleNumber: 3,
    title: 'Budgeting Basics',
    summary: 'Master the 50/30/20 rule and learn how to give every rupee a purpose.',
    level: 'Beginner',
    estimatedMinutes: 6,
    badgeName: 'Budget Architect',
    badgeIcon: 'PieChart',
    explanation:
      'A budget is a simple plan for your money before you spend it. The popular 50/30/20 rule divides your after-tax income into 50% Needs (housing, food, utilities, transport), 30% Wants (dining, entertainment, hobbies), and 20% Savings & Debt Repayment.',
    realLifeExample:
      'On a ₹25,000 monthly income, 50/30/20 allocates ₹12,500 to Needs, ₹7,500 to Wants, and ₹5,000 to Savings. If rent is high in your city, you can customize it to 60/20/20.',
    keyTerms: [
      { term: '50/30/20 Rule', definition: 'A guideline splitting income into 50% Needs, 30% Wants, and 20% Savings.' },
      { term: 'Needs vs. Wants', definition: 'Needs are essential for survival/work; Wants improve lifestyle but are optional.' },
      { term: 'Zero-Based Budget', definition: 'Assigning every rupee of income to expenses, goals, or savings until ₹0 remains unassigned.' },
    ],
    interactiveCards: [
      { front: 'Is a high-speed phone upgrade a Need or a Want?', back: 'A basic phone for work/communication is a Need; a flagship upgrade is a Want.' },
      { front: 'Can you customize the 50/30/20 percentages?', back: 'Yes! Adjust them to match your city cost of living and savings goals.' },
    ],
    quiz: [
      {
        question: 'In the 50/30/20 rule, what does the 20% represent?',
        options: ['Entertainment', 'Savings and financial goals', 'Rent and groceries'],
        correctIndex: 1,
        explanation: '20% is dedicated to savings, emergency funds, and extra debt payoff.',
      },
      {
        question: 'On ₹30,000 income, how much is 50% for Needs?',
        options: ['₹10,000', '₹15,000', '₹20,000'],
        correctIndex: 1,
        explanation: '50% of ₹30,000 is ₹15,000.',
      },
      {
        question: 'What should you do if your Wants exceed 30%?',
        options: ['Ignore the budget', 'Trim discretionary spending or adjust categories', 'Borrow money'],
        correctIndex: 1,
        explanation: 'Reviewing and trimming Wants keeps your savings on track.',
      },
    ],
  },
  {
    moduleNumber: 4,
    title: 'Saving Money',
    summary: 'Learn "Pay Yourself First", emergency funds, and goal-based saving.',
    level: 'Beginner',
    estimatedMinutes: 5,
    badgeName: 'Savings Star',
    badgeIcon: 'PiggyBank',
    explanation:
      'Saving is not what is left after spending—it is what you set aside before spending. Paying yourself first means moving your savings target on payday. An emergency fund of 3–6 months of essential expenses protects you from unexpected shocks.',
    realLifeExample:
      'Setting up an automatic transfer of ₹4,000 on the 1st of every month builds ₹48,000 in a year without relying on willpower at the end of the month.',
    keyTerms: [
      { term: 'Pay Yourself First', definition: 'Saving a fixed portion of income immediately upon receiving it.' },
      { term: 'Emergency Fund', definition: 'Liquid cash reserved strictly for true emergencies like medical bills or job loss.' },
      { term: 'Sinking Fund', definition: 'Saving gradually for a planned future expense like a laptop or vacation.' },
    ],
    interactiveCards: [
      { front: 'How many months of expenses should an emergency fund cover?', back: 'Ideally 3 to 6 months of essential living expenses.' },
      { front: 'Where should an emergency fund be kept?', back: 'In a safe, liquid account (like a savings account or sweep-in FD) you can access quickly.' },
    ],
    quiz: [
      {
        question: 'What does "Pay Yourself First" mean?',
        options: ['Buy yourself a gift on payday', 'Transfer money to savings before spending on wants', 'Pay credit cards last'],
        correctIndex: 1,
        explanation: 'Prioritizing savings first ensures your goals are funded consistently.',
      },
      {
        question: 'Which situation is a valid use of an Emergency Fund?',
        options: ['Flash sale on sneakers', 'Unexpected hospital bill', 'Weekend concert'],
        correctIndex: 1,
        explanation: 'Emergency funds are for urgent, unforeseen necessities.',
      },
      {
        question: 'If essential expenses are ₹15,000/month, what is a 3-month emergency fund?',
        options: ['₹30,000', '₹45,000', '₹60,000'],
        correctIndex: 1,
        explanation: '3 × ₹15,000 = ₹45,000.',
      },
    ],
  },
  {
    moduleNumber: 5,
    title: 'Banking Fundamentals',
    summary: 'Understand savings accounts, debit vs. credit cards, UPI safety, and bank statements.',
    level: 'Beginner',
    estimatedMinutes: 5,
    badgeName: 'Banking Pro',
    badgeIcon: 'Landmark',
    explanation:
      'Banks keep your money safe and help you transact. A Savings Account earns modest interest while keeping money accessible. Debit cards spend money you already have; Credit cards borrow money from the bank that must be repaid on time to avoid steep interest.',
    realLifeExample:
      'Paying your full credit card bill before the due date costs ₹0 interest. Paying only the "minimum due" can trigger 30%–42% annual interest.',
    keyTerms: [
      { term: 'Debit Card', definition: 'Deducts money directly from your bank account.' },
      { term: 'Credit Card', definition: 'A short-term loan line from a bank; full timely repayment avoids interest.' },
      { term: 'Minimum Balance', definition: 'The lowest balance required in some accounts to avoid penalty fees.' },
    ],
    interactiveCards: [
      { front: 'Debit Card vs. Credit Card', back: 'Debit = your own money now. Credit = borrowed money you must repay.' },
      { front: 'Should you ever pay only the credit card minimum due?', back: 'Avoid it if possible—the remaining balance accrues very high interest.' },
    ],
    quiz: [
      {
        question: 'Which card deducts money directly from your existing bank balance?',
        options: ['Credit Card', 'Debit Card', 'Loan Card'],
        correctIndex: 1,
        explanation: 'A debit card uses funds already in your bank account.',
      },
      {
        question: 'How do you avoid paying interest on a credit card?',
        options: ['Pay only the minimum due', 'Pay the full statement balance before the due date', 'Never check statements'],
        correctIndex: 1,
        explanation: 'Paying the full balance on time keeps you within the interest-free grace period.',
      },
      {
        question: 'Why review your bank statement monthly?',
        options: ['To spot unauthorized charges or forgotten subscriptions', 'It is required by law', 'To increase interest rates'],
        correctIndex: 0,
        explanation: 'Monthly checks catch errors, fraud, and recurring leaks early.',
      },
    ],
  },
  {
    moduleNumber: 6,
    title: 'Understanding Loans and Debt',
    summary: 'Learn how EMIs, interest rates, principal, and debt payoff strategies work.',
    level: 'Intermediate',
    estimatedMinutes: 6,
    badgeName: 'Debt Strategist',
    badgeIcon: 'Scale',
    explanation:
      'A loan lets you borrow money (Principal) and repay it with Interest over a Tenure through EMIs (Equated Monthly Installments). Longer tenures reduce monthly EMI but increase total interest paid. Always compare interest rates (APR) and keep total EMIs manageable.',
    realLifeExample:
      'A ₹1,00,000 loan at 12% for 1 year has a higher EMI (₹8,885) and ₹6,619 total interest. Stretching it to 3 years lowers EMI to ₹3,321, but total interest jumps to ₹19,572.',
    keyTerms: [
      { term: 'Principal', definition: 'The original amount of money borrowed.' },
      { term: 'EMI', definition: 'Equated Monthly Installment—fixed monthly payment toward principal and interest.' },
      { term: 'Avalanche Method', definition: 'Paying off the highest-interest debt first to minimize total interest cost.' },
    ],
    interactiveCards: [
      { front: 'Does a longer loan tenure save money or cost more?', back: 'It lowers the monthly EMI, but costs MORE in total interest over time.' },
      { front: 'Healthy EMI-to-Income Guideline', back: 'Try to keep total monthly EMIs under 30%–35% of net monthly income.' },
    ],
    quiz: [
      {
        question: 'What happens when you choose a much longer loan tenure?',
        options: ['Total interest paid increases', 'Total interest paid drops to zero', 'Principal disappears'],
        correctIndex: 0,
        explanation: 'Paying interest for more months increases total borrowing cost.',
      },
      {
        question: 'Which debt payoff method saves the most interest mathematically?',
        options: ['Avalanche Method (highest interest rate first)', 'Paying randomly', 'Ignoring small loans'],
        correctIndex: 0,
        explanation: 'Targeting the highest APR debt first reduces total interest charges fastest.',
      },
      {
        question: 'What does EMI stand for?',
        options: ['Easy Money Income', 'Equated Monthly Installment', 'Extra Monthly Interest'],
        correctIndex: 1,
        explanation: 'EMI is Equated Monthly Installment.',
      },
    ],
  },
  {
    moduleNumber: 7,
    title: 'Simple and Compound Interest',
    summary: 'See how money grows over time and why starting early creates a massive advantage.',
    level: 'Beginner',
    estimatedMinutes: 6,
    badgeName: 'Compounding Wizard',
    badgeIcon: 'TrendingUp',
    explanation:
      'Simple Interest is calculated only on the original principal: SI = (P × R × T) / 100. Compound Interest is calculated on principal PLUS previously earned interest: A = P(1 + r/n)^(nt). Over long periods, compounding accelerates wealth growth dramatically.',
    realLifeExample:
      '₹10,000 at 10% for 10 years earns ₹10,000 under Simple Interest (Total ₹20,000), but grows to ₹25,937 under annual Compound Interest!',
    keyTerms: [
      { term: 'Simple Interest', definition: 'Interest earned strictly on the initial principal amount.' },
      { term: 'Compound Interest', definition: 'Interest earned on both principal and accumulated prior interest.' },
      { term: 'Rule of 72', definition: 'Divide 72 by the annual interest rate to estimate years needed to double your money.' },
    ],
    interactiveCards: [
      { front: 'Rule of 72 Example: At 8% annual return, how long to double money?', back: '72 ÷ 8 = approximately 9 years.' },
      { front: 'Why does starting 5 years earlier matter so much?', back: 'Compounding accelerates in later years—early years build the base.' },
    ],
    quiz: [
      {
        question: 'Which interest type earns "interest on interest"?',
        options: ['Simple Interest', 'Compound Interest', 'Zero Interest'],
        correctIndex: 1,
        explanation: 'Compound interest reinvests earned interest so future interest grows on a larger base.',
      },
      {
        question: 'Using the Rule of 72, about how many years does money take to double at 12%?',
        options: ['6 years', '12 years', '24 years'],
        correctIndex: 0,
        explanation: '72 ÷ 12 = 6 years.',
      },
      {
        question: 'What is Simple Interest on ₹5,000 at 10% for 2 years?',
        options: ['₹500', '₹1,000', '₹1,050'],
        correctIndex: 1,
        explanation: '(5000 × 10 × 2) / 100 = ₹1,000.',
      },
    ],
  },
  {
    moduleNumber: 8,
    title: 'Inflation and Purchasing Power',
    summary: 'Understand why prices rise over time and how inflation affects idle cash.',
    level: 'Intermediate',
    estimatedMinutes: 5,
    badgeName: 'Inflation Fighter',
    badgeIcon: 'Flame',
    explanation:
      'Inflation is the rate at which general prices of goods and services rise over time. As prices rise, each rupee buys less—this is a drop in purchasing power. To preserve wealth long-term, savings/investments should aim to beat inflation.',
    realLifeExample:
      'If a movie + snack combo costs ₹500 today and inflation averages 6% per year, that same combo will cost about ₹895 in 10 years.',
    keyTerms: [
      { term: 'Inflation', definition: 'A sustained increase in the general price level of goods and services.' },
      { term: 'Purchasing Power', definition: 'The real amount of goods/services one unit of currency can buy.' },
      { term: 'Real Return', definition: 'Nominal return minus the inflation rate.' },
    ],
    interactiveCards: [
      { front: 'If your bank pays 3% interest and inflation is 6%, what is your real return?', back: 'Approximately -3% (you lose purchasing power).' },
      { front: 'Does inflation affect emergency cash?', back: 'Emergency funds prioritize instant safety over beating inflation; long-term goals need growth.' },
    ],
    quiz: [
      {
        question: 'What happens to purchasing power when inflation rises?',
        options: ['Each rupee buys more', 'Each rupee buys less', 'Prices stay frozen'],
        correctIndex: 1,
        explanation: 'Higher prices mean the same amount of money buys fewer goods.',
      },
      {
        question: 'If an investment earns 9% and inflation is 5%, what is the approximate real return?',
        options: ['14%', '4%', '5%'],
        correctIndex: 1,
        explanation: 'Real return ≈ 9% - 5% = 4%.',
      },
      {
        question: 'Why is keeping all long-term retirement money in 0% cash risky?',
        options: ['Inflation quietly erodes its buying power', 'Cash expires every year', 'Banks ban cash'],
        correctIndex: 0,
        explanation: 'Over decades, inflation significantly reduces what idle cash can purchase.',
      },
    ],
  },
  {
    moduleNumber: 9,
    title: 'Introduction to Investments',
    summary: 'Explore risk vs. return, diversification, SIPs, and long-term goal alignment.',
    level: 'Intermediate',
    estimatedMinutes: 6,
    badgeName: 'Smart Investor',
    badgeIcon: 'BarChart3',
    explanation:
      'Investing means putting money into assets (like mutual funds, index funds, bonds, or fixed deposits) with the goal of long-term growth. Higher potential returns generally come with higher short-term risk. Diversification spreads your money across assets so one drop does not derail everything. Note: Market returns are never guaranteed.',
    realLifeExample:
      'Instead of timing the market, investing ₹2,000 monthly via a Systematic Investment Plan (SIP) buys more units when prices dip and fewer when prices rise.',
    keyTerms: [
      { term: 'Diversification', definition: 'Spreading investments across different assets to reduce risk.' },
      { term: 'SIP', definition: 'Systematic Investment Plan—investing a fixed amount regularly.' },
      { term: 'Risk Tolerance', definition: 'Your ability and comfort to handle temporary ups and downs in value.' },
    ],
    interactiveCards: [
      { front: 'What should come BEFORE market investing?', back: 'An emergency fund and clearing high-interest debt.' },
      { front: 'Can any legitimate market investment guarantee 25% returns?', back: 'No! Guaranteed high returns are a major red flag for scams.' },
    ],
    quiz: [
      {
        question: 'What is Diversification?',
        options: ['Putting all money into one hot stock', 'Spreading investments across multiple asset types', 'Keeping money under a mattress'],
        correctIndex: 1,
        explanation: 'Diversification reduces the impact if a single investment performs poorly.',
      },
      {
        question: 'What is a key benefit of a SIP (Systematic Investment Plan)?',
        options: ['Guaranteed profits', 'Disciplined regular investing that averages purchase cost', 'Zero market risk'],
        correctIndex: 1,
        explanation: 'SIPs build consistency and average out market volatility over time.',
      },
      {
        question: 'Which statement about investing is TRUE?',
        options: ['Market returns are guaranteed', 'Higher potential returns usually carry higher risk', 'You need ₹10 lakh to start'],
        correctIndex: 1,
        explanation: 'Risk and potential return go hand in hand, and returns are never guaranteed.',
      },
    ],
  },
  {
    moduleNumber: 10,
    title: 'Financial Fraud Awareness',
    summary: 'Spot phishing, OTP scams, fake investment schemes, and protect your digital money.',
    level: 'Beginner',
    estimatedMinutes: 5,
    badgeName: 'Fraud Shield',
    badgeIcon: 'ShieldCheck',
    explanation:
      'Digital payments are convenient, but scammers use urgency, greed, or fear to trick people. Never share OTPs, UPI PINs, CVVs, or passwords—no legitimate bank or app (including FinWise AI) will ever ask for them. Be wary of "guaranteed double money" schemes or unknown payment links.',
    realLifeExample:
      'A caller claims your KYC expired and asks for an OTP or to install a screen-sharing app. Hanging up and calling your bank\'s official number directly protects your account.',
    keyTerms: [
      { term: 'Phishing', definition: 'Fake messages, emails, or links pretending to be a trusted bank or service.' },
      { term: 'OTP / UPI PIN', definition: 'Secret authorization codes that must NEVER be shared with anyone.' },
      { term: 'Ponzi / Scam Scheme', definition: 'Fraudulent offers promising unrealistic, guaranteed high returns.' },
    ],
    interactiveCards: [
      { front: 'Do you need to enter your UPI PIN to RECEIVE money?', back: 'NO! You only enter a UPI PIN to SEND money.' },
      { front: 'What if someone asks for your OTP to "cancel a wrong transfer"?', back: 'It is a scam—never share an OTP.' },
    ],
    quiz: [
      {
        question: 'When is it safe to share your bank OTP or UPI PIN?',
        options: ['With bank customer care on the phone', 'Never—keep OTPs and PINs strictly private', 'With a friend helping you'],
        correctIndex: 1,
        explanation: 'Legitimate banks and apps never ask for your OTP, PIN, or password.',
      },
      {
        question: 'To RECEIVE money via UPI, what must you enter?',
        options: ['Your UPI PIN', 'Nothing—no PIN is needed to receive money', 'Your ATM CVV'],
        correctIndex: 1,
        explanation: 'Entering a UPI PIN authorizes money leaving your account, never incoming funds.',
      },
      {
        question: 'Which is a warning sign of a financial scam?',
        options: ['Transparent risk disclosures', 'Promises of "guaranteed 50% monthly returns" with urgency', 'Official bank app notifications'],
        correctIndex: 1,
        explanation: 'Unrealistic guaranteed returns and artificial urgency are classic scam tactics.',
      },
    ],
  },
];

async function seedLearningModules() {
  for (const mod of MODULES_DATA) {
    await LearningModule.findOneAndUpdate(
      { moduleNumber: mod.moduleNumber },
      mod,
      { upsert: true, new: true }
    );
  }
  console.log('Financial Literacy modules verified/seeded (10 modules).');
}

module.exports = { seedLearningModules, MODULES_DATA };
