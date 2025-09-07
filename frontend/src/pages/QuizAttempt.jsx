// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import api from "../api/axios";

// export default function QuizAttempt() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [quiz, setQuiz] = useState(null);
//   const [answers, setAnswers] = useState({});
//   const [result, setResult] = useState(null);
//   const [user, setUser] = useState(null);
//   const [timer, setTimer] = useState(null);

//   useEffect(() => {
//     api.get(`/quizzes/${id}`).then(res => setQuiz(res.data)).catch(err => console.error(err));
//     api.get("/auth/me").then(res => setUser(res.data)).catch(() => setUser(null));
//   }, [id]);

//   // optional timer
//   useEffect(() => {
//     if (!quiz || !quiz.timeLimitSeconds) return;
//     setTimer(quiz.timeLimitSeconds);
//     const t = setInterval(() => setTimer(prev => (prev ? prev - 1 : 0)), 1000);
//     return () => clearInterval(t);
//   }, [quiz]);

//   useEffect(() => {
//     if (timer === 0 && !result) {
//       handleSubmit();
//     }
//   }, [timer]);

//   const handleOptionChange = (qId, option) => setAnswers(prev => ({ ...prev, [qId]: option }));

//   const handleSubmit = async () => {
//     if (!user) return navigate("/login");
//     const payload = {
//       quizId: id,
//       answers: Object.entries(answers).map(([qId, option]) => ({ questionId: qId, selectedOption: option }))
//     };

//     try {
//       const res = await api.post("/attempts", payload);
//       setResult(res.data);
//     } catch (err) {
//       console.error("Error submitting attempt:", err);
//       alert("Failed to submit attempt. Try again.");
//     }
//   };

//   if (!quiz) return <p className="p-6">Loading quiz...</p>;

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <div className="flex items-center justify-between mb-4">
//         <h1 className="text-2xl font-bold">{quiz.title}</h1>
//         {quiz.timeLimitSeconds > 0 && <div className="text-sm">Time left: {Math.floor(timer/60)}:{String(timer%60).padStart(2,'0')}</div>}
//       </div>

//       {result ? (
//         <div>
//           <h2 className="text-xl font-semibold">Score: {result.score} / {result.total}</h2>
//           <div className="mt-4 space-y-3">
//             {result.answers.map(a => (
//               <div key={a.questionId} className="p-3 border rounded bg-white dark:bg-gray-800">
//                 <p className="font-medium">Question ID: {a.questionId}</p>
//                 <p>Your: {a.selectedOption} — {a.isCorrect ? "Correct" : "Wrong"}</p>
//                 {a.explanation && <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Explanation: {a.explanation}</p>}
//               </div>
//             ))}
//           </div>
//         </div>
//       ) : (
//         <>
//           {quiz.questions.map(q => (
//             <div key={q._id} className="mb-4 p-4 border rounded bg-white dark:bg-gray-800">
//               <p className="font-semibold">{q.question}</p>
//               <div className="mt-2 space-y-1">
//                 {q.options.map(opt => (
//                   <label key={opt} className="block">
//                     <input type="radio" name={q._id} checked={answers[q._id]===opt} onChange={() => handleOptionChange(q._id, opt)} />
//                     <span className="ml-2">{opt}</span>
//                   </label>
//                 ))}
//               </div>
//             </div>
//           ))}

//           <div className="flex items-center justify-between">
//             <button onClick={() => navigate(-1)} className="px-3 py-1 border rounded">Back</button>
//             <button onClick={handleSubmit} className="px-4 py-2 bg-blue-600 text-white rounded">Submit Quiz</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function QuizAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [user, setUser] = useState(null);
  const [timer, setTimer] = useState(null);

  useEffect(() => {
    api.get(`/quizzes/${id}`)
      .then(res => setQuiz(res.data))
      .catch(err => console.error(err));

    api.get("/auth/me")
      .then(res => setUser(res.data))
      .catch(() => setUser(null));
  }, [id]);

  // optional timer
  useEffect(() => {
    if (!quiz || !quiz.timeLimitSeconds) return;
    setTimer(quiz.timeLimitSeconds);
    const t = setInterval(() => setTimer(prev => (prev ? prev - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [quiz]);

  useEffect(() => {
    if (timer === 0 && !result) handleSubmit();
  }, [timer]);

  const handleOptionChange = (qId, option) =>
    setAnswers(prev => ({ ...prev, [qId]: option }));

  const handleSubmit = async () => {
    if (!user) return navigate("/login");

    const payload = {
      quizId: id,
      answers: Object.entries(answers).map(([qId, option]) => ({
        questionId: qId,
        selectedOption: option
      }))
    };

    try {
      const res = await api.post("/attempts", payload);
      // Merge question text for display
      const mergedResult = {
        ...res.data,
        answers: res.data.answers.map(a => {
          const q = quiz.questions.find(q => q._id === a.questionId);
          return { ...a, questionText: q?.question || "N/A" };
        })
      };
      setResult(mergedResult);
    } catch (err) {
      console.error("Error submitting attempt:", err);
      alert("Failed to submit attempt. Try again.");
    }
  };

  if (!quiz) return <p className="p-6">Loading quiz...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">{quiz.title}</h1>
        {quiz.timeLimitSeconds > 0 && (
          <div className="text-sm">
            Time left: {Math.floor(timer / 60)}:
            {String(timer % 60).padStart(2, "0")}
          </div>
        )}
      </div>

      {result ? (
        <div>
          <h2 className="text-xl font-semibold">
            Score: {result.score} / {result.total}
          </h2>
          <div className="mt-4 space-y-3">
            {result.answers.map(a => (
              <div
                key={a.questionId}
                className="p-3 border rounded bg-white dark:bg-gray-800"
              >
                <p className="font-medium">Question: {a.question}</p>
                <p>
                  Your Answer: {a.selectedOption} —{" "}
                  {a.isCorrect ? "Correct" : "Wrong"}
                </p>
                {a.explanation && (
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    Explanation: {a.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {quiz.questions.map(q => (
            <div
              key={q._id}
              className="mb-4 p-4 border rounded bg-white dark:bg-gray-800"
            >
              <p className="font-semibold">{q.question}</p>
              <div className="mt-2 space-y-1">
                {q.options.map(opt => (
                  <label key={opt} className="block">
                    <input
                      type="radio"
                      name={q._id}
                      checked={answers[q._id] === opt}
                      onChange={() => handleOptionChange(q._id, opt)}
                    />
                    <span className="ml-2">{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="px-3 py-1 border rounded"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Submit Quiz
            </button>
          </div>
        </>
      )}
    </div>
  );
}
