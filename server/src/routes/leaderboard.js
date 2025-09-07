import express from "express";
import Attempt from "../models/attempt.js";
import User from "../models/user.js";

const router = express.Router();

// GET /api/leaderboard
router.get("/", async (req, res) => {
  try {
    // Aggregate total scores per user
    const leaderboard = await Attempt.aggregate([
      {
        $group: {
          _id: "$userId",
          totalScore: { $sum: "$score" },
        },
      },
      { $sort: { totalScore: -1 } }, // highest score first
      { $limit: 10 },                // top 10 users
    ]);

    // Populate user names
    const populated = await User.populate(leaderboard, { path: "_id", select: "name" });

    const result = populated.map((item) => ({
      _id: item._id._id,
      name: item._id.name,
      totalScore: item.totalScore,
    }));

    res.json(result);
  } catch (err) {
    console.error("Leaderboard error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
