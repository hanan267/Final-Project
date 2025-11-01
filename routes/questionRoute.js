const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { 
    postQuestion, 
    getAllQuestions, 
    getSingleQuestion, 
    postAnswer, 
    getAnswers 
} = require('../controllers/questionController');

// Question routes
router.post('/question', authMiddleware, postQuestion);
router.get('/question', getAllQuestions);
router.get('/question/:question_id', getSingleQuestion);

// Answer routes
router.post('/answer', authMiddleware, postAnswer);
router.get('/answer/:question_id', getAnswers);

module.exports = router;
