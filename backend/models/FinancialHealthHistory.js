const mongoose = require('mongoose');

const financialHealthHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    month: {
      type: String,
      required: true, // YYYY-MM
    },
    overallScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    breakdown: {
      savingsRateScore: { type: Number, default: 0 },
      budgetAdherenceScore: { type: Number, default: 0 },
      expenseRatioScore: { type: Number, default: 0 },
      emergencyFundScore: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

financialHealthHistorySchema.index({ userId: 1, month: 1 }, { unique: true });

module.exports = mongoose.model('FinancialHealthHistory', financialHealthHistorySchema);
