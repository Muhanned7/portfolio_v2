const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

// Chatbot routes
router.post('/chat', apiController.chat);
router.post('/clear-history', apiController.clearHistory);
router.post('/history', apiController.getHistory);
router.get('/health', apiController.healthCheck);

// Your existing route (if you still need it)
//router.get('/data', apiController.getData);

module.exports = router;