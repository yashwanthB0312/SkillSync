import express from "express";
import Quiz from "../models/Quiz.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

// list + filter by category
router.get("/", async (req,res)=>{
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const quizzes = await Quiz.find(filter).select("-questions.answer"); // hide answers
    res.json(quizzes);
  } catch(err){ res.status(500).json({ error: err.message }); }
});

// single quiz - send questions but hide answer field
router.get("/:id", async (req,res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ error: "Quiz not found" });
    // remove answer before sending
    const safeQuiz = quiz.toObject();
    safeQuiz.questions = safeQuiz.questions.map(q => ({ _id: q._id, question: q.question, options: q.options, explanation: q.explanation }));
    res.json(safeQuiz);
  } catch(err){ res.status(500).json({ error: err.message }); }
});

// admin: create quiz (protected)
router.post("/", auth, async (req,res)=>{
  try {
    // you might check role here for admin-only
    const data = req.body;
    const quiz = await new Quiz({ ...data, createdBy: req.user.id }).save();
    res.status(201).json(quiz);
  } catch(err){ res.status(500).json({ error: err.message }); }
});

export default router;
