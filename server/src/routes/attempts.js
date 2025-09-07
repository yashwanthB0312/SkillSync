import express from "express";
import Attempt from "../models/attempt.js";
import Quiz from "../models/Quiz.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const { quizId, answers } = req.body;
    const userId = req.user.id;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ error: "Quiz not found" });

    let score = 0;

    const checked = answers.map((ans) => {
      const q = quiz.questions.id(ans.questionId);
      const isCorrect = q ? q.answer === ans.selectedOption : false;
      if (isCorrect) score++;

      return {
        questionId: ans.questionId,
        questionText: q?.question || "",   
        selectedOption: ans.selectedOption,
        isCorrect,
        explanation: q?.explanation || "",
      };
    });

    const attempt = await new Attempt({
      userId,
      quizId,
      answers: checked,
      score,
      total: quiz.questions.length,
    }).save();

    res.status(201).json(attempt);
  } catch (err) {
    console.error("❌ Error saving attempt:", err);
    res.status(500).json({ error: err.message });
  }
});

router.get("/me", auth, async (req,res)=>{
  try {
    const attempts = await Attempt.find({ userId: req.user.id }).populate("quizId", "title category").sort({ attemptedAt: -1 });
    res.json(attempts);
  } catch(err){ res.status(500).json({ error: err.message }); }
});

export default router;
