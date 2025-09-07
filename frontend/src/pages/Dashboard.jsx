import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard(){
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    api.get('/attempts/me').then(res => setAttempts(res.data)).catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl mb-4">Your Attempts</h1>
      {attempts.length === 0 ? (
        <p>No attempts yet</p>
      ) : (
        <div className="space-y-3">
          {attempts.map(a => (
            <div key={a._id} className="p-3 border rounded bg-white dark:bg-gray-800">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{a.quizId?.title || 'Quiz'}</h3>
                  <p className="text-sm">{new Date(a.attemptedAt).toLocaleString()}</p>
                </div>
                <div className="font-bold">{a.score}/{a.total}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}