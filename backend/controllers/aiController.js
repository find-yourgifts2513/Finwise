const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');
const { generateFallbackResponse } = require('../utils/aiFallback');

// POST /api/ai/chat
exports.chatWithAssistant = async (req, res, next) => {
  try {
    const { message, shareFinancialContext = false } = req.body;

    if (!message || !String(message).trim()) {
      return res.status(400).json({ message: 'Please enter a question for FinWise Assistant.' });
    }

    const cleanMessage = String(message).trim().slice(0, 1000);

    // Only gather user's financial summary if they explicitly consented in this request or profile
    const isAuthorized = Boolean(shareFinancialContext && req.user.aiDataConsent);
    let userContext = {
      authorized: false,
      currency: req.user.preferredCurrency || 'INR',
    };

    if (isAuthorized) {
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

      const [transactions, budget] = await Promise.all([
        Transaction.find({ userId: req.user._id, date: { $gte: startOfMonth } }),
        Budget.findOne({ userId: req.user._id, month: monthKey }),
      ]);

      let txIncome = 0;
      let txExpenses = 0;
      const catTotals = {};
      for (const tx of transactions) {
        if (tx.type === 'income') txIncome += tx.amount;
        else {
          txExpenses += tx.amount;
          catTotals[tx.category] = (catTotals[tx.category] || 0) + tx.amount;
        }
      }

      const monthlyIncome = txIncome || budget?.monthlyIncome || req.user.monthlyIncome || 0;
      const savingsRate =
        monthlyIncome > 0
          ? Math.max(0, Math.round(((monthlyIncome - txExpenses) / monthlyIncome) * 100))
          : 0;
      const topCategory = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0]?.[0] || '';

      userContext = {
        authorized: true,
        currency: req.user.preferredCurrency || 'INR',
        monthlyIncome,
        monthlyExpenses: txExpenses,
        savingsRate,
        topCategory,
      };
    }

    const apiKey = process.env.AI_API_KEY;
    const apiUrl = process.env.AI_API_URL || 'https://api.openai.com/v1/chat/completions';
    const model = process.env.AI_MODEL || 'gpt-4o-mini';

    // Use external AI API only when configured; otherwise use rule-based fallback
    if (apiKey && apiKey.trim()) {
      try {
        const systemPrompt =
          'You are FinWise Assistant, a friendly, beginner-focused financial literacy and budgeting educator. ' +
          'Explain concepts simply with practical examples. Never guarantee investment returns. ' +
          'Clearly state that your response is educational information, not professional financial advice. ' +
          'Never ask for bank passwords, OTPs, or PINs.' +
          (userContext.authorized
            ? ` User authorized summary (currency ${userContext.currency}): Monthly Income ${userContext.monthlyIncome}, Monthly Expenses ${userContext.monthlyExpenses}, Savings Rate ${userContext.savingsRate}%, Top Expense Category: ${userContext.topCategory || 'N/A'}.`
            : '');

        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey.trim()}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: cleanMessage },
            ],
            temperature: 0.5,
            max_tokens: 500,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const reply = data?.choices?.[0]?.message?.content;
          if (reply) {
            return res.json({
              reply,
              source: 'ai_api',
              usedPersonalContext: userContext.authorized,
            });
          }
        }
      } catch (apiErr) {
        console.warn('External AI API unavailable, falling back to rule-based engine:', apiErr.message);
      }
    }

    // Rule-based intelligent fallback
    const fallbackReply = generateFallbackResponse(cleanMessage, userContext);
    res.json({
      reply: fallbackReply,
      source: 'rule_based_fallback',
      usedPersonalContext: userContext.authorized,
    });
  } catch (error) {
    next(error);
  }
};
