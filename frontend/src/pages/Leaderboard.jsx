import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function Leaderboard() {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await api.get("/leaderboard"); // Make sure backend route is registered
        setLeaders(res.data);
      } catch (err) {
        console.error("Failed to fetch leaderboard:", err);
        setError("Unable to load leaderboard.");
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (loading) return <p className="text-center mt-6">Loading leaderboard...</p>;
  if (error) return <p className="text-center mt-6 text-red-500">{error}</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Leaderboard</h1>

      {leaders.length === 0 ? (
        <p>No attempts yet.</p>
      ) : (
        <table className="w-full table-auto border-collapse border border-gray-300 dark:border-gray-600">
          <thead className="bg-gray-200 dark:bg-gray-700">
            <tr>
              <th className="border px-4 py-2">Rank</th>
              <th className="border px-4 py-2">User</th>
              <th className="border px-4 py-2">Score</th>
            </tr>
          </thead>
          <tbody>
            {leaders.map((user, idx) => (
              <tr
                key={user._id}
                className="hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <td className="border px-4 py-2 text-center">{idx + 1}</td>
                <td className="border px-4 py-2">{user.name}</td>
                <td className="border px-4 py-2 text-center">{user.totalScore}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
