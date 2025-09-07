import mongoose from "mongoose";

const attemptAnswerSchema = new mongoose.Schema({
  questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
  selectedOption: { type: String },
  isCorrect: { type: Boolean, default: false },
  explanation: { type: String },
});

const attemptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  quizId: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true },
  answers: [attemptAnswerSchema],
  score: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  attemptedAt: { type: Date, default: Date.now },
});

// Prevent OverwriteModelError by checking if model already exists
export default mongoose.models.Attempt || mongoose.model("Attempt", attemptSchema);
