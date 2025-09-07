import React from "react";
import { useNavigate } from "react-router-dom";

export default function QuizCard({ quiz }) {
  const navigate = useNavigate();
  return (
    <div className="p-4 border rounded shadow-sm bg-white dark:bg-gray-800">
      <h3 className="font-semibold text-lg">{quiz.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300">{quiz.description}</p>
      <div className="mt-3 flex items-center justify-between">
        <button onClick={() => navigate(`/quiz/${quiz._id}`)} className="px-3 py-1 bg-blue-600 text-white rounded">Start</button>
      </div>
    </div>
  );
}