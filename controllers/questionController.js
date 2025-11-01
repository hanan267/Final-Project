const dbConnection = require('../DataBase/dbConfig');
const { StatusCodes } = require('http-status-codes');

// POST QUESTION
async function postQuestion(req, res) {
    const { title, body } = req.body;
    const user_id = req.user.userid;
    if (!title || !body) return res.status(StatusCodes.BAD_REQUEST).json({ msg: "Title and body required" });

    try {
        await dbConnection.query(
            "INSERT INTO questionTable (user_id, title, body) VALUES (?,?,?)",
            [user_id, title, body]
        );
        res.status(StatusCodes.CREATED).json({ msg: "Question posted successfully" });
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ msg: error.message });
    }
}

// GET ALL QUESTIONS
async function getAllQuestions(req, res) {
    try {
        const [questions] = await dbConnection.query(
            "SELECT q.question_id, q.title, q.body, q.created_at, u.username FROM questionTable q JOIN userTable u ON q.user_id = u.userid"
        );
        res.status(StatusCodes.OK).json(questions);
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ msg: error.message });
    }
}

// GET SINGLE QUESTION
async function getSingleQuestion(req, res) {
    const { question_id } = req.params;
    try {
        const [question] = await dbConnection.query(
            "SELECT q.question_id, q.title, q.body, q.created_at, u.username FROM questionTable q JOIN userTable u ON q.user_id = u.userid WHERE q.question_id=?",
            [question_id]
        );
        if (question.length === 0) return res.status(StatusCodes.NOT_FOUND).json({ msg: "Question not found" });
        res.status(StatusCodes.OK).json(question[0]);
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ msg: error.message });
    }
}

// POST ANSWER
async function postAnswer(req, res) {
    const { question_id, answer_text } = req.body;
    const user_id = req.user.userid;
    if (!answer_text || !question_id) return res.status(StatusCodes.BAD_REQUEST).json({ msg: "Answer and question_id required" });

    try {
        // Optional: check if question exists
        const [question] = await dbConnection.query("SELECT * FROM questionTable WHERE question_id=?", [question_id]);
        if (question.length === 0) return res.status(StatusCodes.NOT_FOUND).json({ msg: "Question not found" });

        await dbConnection.query(
            "INSERT INTO answerTable (question_id, user_id, answer_text) VALUES (?,?,?)",
            [question_id, user_id, answer_text]
        );
        res.status(StatusCodes.CREATED).json({ msg: "Answer posted successfully" });
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ msg: error.message });
    }
}

// GET ANSWERS FOR A QUESTION
async function getAnswers(req, res) {
    const { question_id } = req.params;
    try {
        const [answers] = await dbConnection.query(
            "SELECT a.answer_id, a.answer_text, a.created_at, u.username FROM answerTable a JOIN userTable u ON a.user_id = u.userid WHERE a.question_id=?",
            [question_id]
        );
        res.status(StatusCodes.OK).json(answers);
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ msg: error.message });
    }
}

module.exports = { postQuestion, getAllQuestions, getSingleQuestion, postAnswer, getAnswers };
