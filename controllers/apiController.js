// controllers/apiController.js
const axios = require('axios');

// Flask server URL
const FLASK_API_URL = process.env.FLASK_API_URL || 'http://localhost:5000';

// Chat with the RAG bot
exports.chat = async (req, res) => {
    try {
        const { question, session_id } = req.body;

        if (!question) {
            return res.status(400).json({ error: 'Question is required' });
        }

        // Send request to Flask server
        const response = await axios.post(`${FLASK_API_URL}/api/chat`, {
            question: question,
            session_id: session_id || null
        });

        // Return the response from Flask
        res.json({
            success: true,
            answer: response.data.answer,
            session_id: response.data.session_id,
            conversation_length: response.data.conversation_length
        });

    } catch (error) {
        console.error('Chat API Error:', error.message);
        res.status(500).json({
            success: false,
            error: 'Failed to get response from chatbot',
            details: error.response?.data || error.message
        });
    }
};

// Clear conversation history
exports.clearHistory = async (req, res) => {
    try {
        const { session_id } = req.body;

        if (!session_id) {
            return res.status(400).json({ error: 'Session ID is required' });
        }

        const response = await axios.post(`${FLASK_API_URL}/api/clear-history`, {
            session_id: session_id
        });

        res.json({
            success: true,
            message: response.data.message
        });

    } catch (error) {
        console.error('Clear History Error:', error.message);
        res.status(500).json({
            success: false,
            error: 'Failed to clear history',
            details: error.response?.data || error.message
        });
    }
};

// Get conversation history
exports.getHistory = async (req, res) => {
    try {
        const { session_id } = req.body;

        if (!session_id) {
            return res.status(400).json({ error: 'Session ID is required' });
        }

        const response = await axios.post(`${FLASK_API_URL}/api/history`, {
            session_id: session_id
        });

        res.json({
            success: true,
            history: response.data.history
        });

    } catch (error) {
        console.error('Get History Error:', error.message);
        res.status(500).json({
            success: false,
            error: 'Failed to get history',
            details: error.response?.data || error.message
        });
    }
};

// Check Flask server health
exports.healthCheck = async (req, res) => {
    try {
        const response = await axios.get(`${FLASK_API_URL}/api/health`);

        res.json({
            success: true,
            flask_status: response.data
        });

    } catch (error) {
        console.error('Health Check Error:', error.message);
        res.status(500).json({
            success: false,
            error: 'Flask server is not responding',
            details: error.message
        });
    }
};