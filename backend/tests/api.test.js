const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateFinancialHealthScore } = require('../utils/healthScore');
const { generateFallbackResponse } = require('../utils/aiFallback');
const { MODULES_DATA } = require('../utils/seedModules');

test('calculateFinancialHealthScore handles missing data fairly', () => {
  const result = calculateFinancialHealthScore({});
  assert.equal(result.overallScore, 50);
  assert.equal(result.hasEnoughData, false);
  assert.ok(result.disclaimer.includes('educational budgeting indicator'));
});

test('calculateFinancialHealthScore rewards strong savings and low expense ratio', () => {
  const result = calculateFinancialHealthScore({
    monthlyIncome: 50000,
    monthlyExpenses: 25000,
    plannedBudgetTotal: 35000,
    emergencyFundSavings: 100000,
    totalGoalSavings: 120000,
  });
  assert.ok(result.overallScore >= 85, `Expected >= 85, got ${result.overallScore}`);
  assert.equal(result.label, 'Excellent');
});

test('generateFallbackResponse handles salary question and never asks for OTP/PIN', () => {
  const reply = generateFallbackResponse('How should I manage a ₹25,000 salary?');
  assert.ok(reply.includes('50/30/20'));
  assert.ok(reply.includes('12,500'));

  const otpReply = generateFallbackResponse('Here is my OTP 1234');
  assert.ok(otpReply.toLowerCase().includes('never share'));
});

test('seedModules contains all 10 financial literacy modules with quizzes', () => {
  assert.equal(MODULES_DATA.length, 10);
  for (const mod of MODULES_DATA) {
    assert.ok(mod.title);
    assert.ok(mod.badgeName);
    assert.ok(mod.quiz.length >= 3);
  }
});
