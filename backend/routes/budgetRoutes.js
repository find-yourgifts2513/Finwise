const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getBudget,
  createOrUpdateBudget,
  updateBudgetById,
} = require('../controllers/budgetController');

router.use(protect);
router.route('/').get(getBudget).post(createOrUpdateBudget);
router.route('/:id').put(updateBudgetById);

module.exports = router;
