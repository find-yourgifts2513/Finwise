const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getModules, submitQuizProgress } = require('../controllers/learningController');

router.use(protect);
router.get('/modules', getModules);
router.post('/progress', submitQuizProgress);

module.exports = router;
