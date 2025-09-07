import React, { useEffect, useState } from "react";
import api from "../api/axios";
import QuizCard from "../components/QuizCard";

export default function Quizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [category, setCategory] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get("/quizzes", { params: category ? { category } : {} });
        setQuizzes(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetch();
  }, [category]);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Quizzes</h1>
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        {quizzes.map(q => (
          <QuizCard key={q._id} quiz={q} />
        ))}
      </div>
    </div>
  );
}