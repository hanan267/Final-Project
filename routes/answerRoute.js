const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const { postAnswer, getAnswers } = require("../controllers/answerController");

router.get("/:question_id", getAnswers);
// backend/routes/answerRoute.js
router.post("/", authMiddleware, postAnswer);


module.exports = router;
