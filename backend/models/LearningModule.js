const mongoose = require('mongoose');

const quizQuestionSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctIndex: { type: Number, required: true },
    explanation: { type: String, required: true },
  },
  { _id: false }
);

const learningModuleSchema = new mongoose.Schema(
  {
    moduleNumber: { type: Number, required: true, unique: true },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    level: { type: String, enum: ['Beginner', 'Intermediate'], default: 'Beginner' },
    estimatedMinutes: { type: Number, default: 5 },
    badgeName: { type: String, required: true },
    badgeIcon: { type: String, default: 'Award' },
    explanation: { type: String, required: true },
    realLifeExample: { type: String, required: true },
    keyTerms: [
      {
        term: { type: String, required: true },
        definition: { type: String, required: true },
      },
    ],
    interactiveCards: [
      {
        front: { type: String, required: true },
        back: { type: String, required: true },
      },
    ],
    quiz: [quizQuestionSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('LearningModule', learningModuleSchema);
