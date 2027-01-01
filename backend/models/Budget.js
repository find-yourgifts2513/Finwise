const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    month: {
      type: String,
      required: true, // Format: YYYY-MM
      match: [/^\d{4}-\d{2}$/, 'Month must be in YYYY-MM format'],
    },
    monthlyIncome: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    rule: {
      needs: { type: Number, default: 50, min: 0, max: 100 },
      wants: { type: Number, default: 30, min: 0, max: 100 },
      savings: { type: Number, default: 20, min: 0, max: 100 },
    },
    plannedCategories: {
      rent: { type: Number, default: 0, min: 0 },
      food: { type: Number, default: 0, min: 0 },
      transportation: { type: Number, default: 0, min: 0 },
      education: { type: Number, default: 0, min: 0 },
      shopping: { type: Number, default: 0, min: 0 },
      entertainment: { type: Number, default: 0, min: 0 },
      healthcare: { type: Number, default: 0, min: 0 },
      bills: { type: Number, default: 0, min: 0 },
      others: { type: Number, default: 0, min: 0 },
    },
  },
  { timestamps: true }
);

budgetSchema.index({ userId: 1, month: 1 }, { unique: true });

module.exports = mongoose.model('Budget', budgetSchema);
