const db = require("../DataBase/dbConfig");
const { StatusCodes } = require("http-status-codes");

// Post answer
async function postAnswer(req, res) {
  const { question_id, content } = req.body;
  if (!question_id || !content)
    return res.status(StatusCodes.BAD_REQUEST).json({ msg: "All fields required" });

  await db.query(
    "INSERT INTO answerTable (question_id, user_id, answer_text) VALUES (?, ?, ?)",
    [question_id, req.user.id, content]
  );
  res.status(StatusCodes.CREATED).json({ msg: "Answer posted successfully" });
}

// Get answers
async function getAnswers(req, res) {
  const { question_id } = req.params;
  const [answers] = await db.query(
    "SELECT a.answer_id, a.answer_text, u.username FROM answerTable a JOIN userTable u ON a.user_id = u.userid WHERE a.question_id = ?",
    [question_id]
  );

  res.status(StatusCodes.OK).json(answers);
}

module.exports = { postAnswer, getAnswers };
