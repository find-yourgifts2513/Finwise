const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { chatWithAssistant } = require('../controllers/aiController');

router.post('/chat', protect, chatWithAssistant);

module.exports = router;
