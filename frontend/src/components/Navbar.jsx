import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import useTheme from "../hooks/useTheme";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const { theme, toggleTheme } = useTheme(); // use toggleTheme from hook
  const navigate = useNavigate();

  // Fetch user info
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return setUser(null);

    api
      .get("/auth/me")
      .then((res) => setUser(res.data))
      .catch(() => setUser(null));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-lg">
          SkillSync
        </Link>
        <div className="flex items-center space-x-4">
          <Link to="/" className="hidden sm:inline">
            Quizzes
          </Link>
          <Link to="/leaderboard" className="hidden sm:inline">Leaderboard</Link>
          <Link to="/dashboard" className="hidden sm:inline">
            Dashboard
          </Link>
          {user?.role === "admin" && <Link to="/admin">Admin</Link>}

          {user ? (
            <div className="flex items-center space-x-2">
              <span className="text-sm">Hi, {user.name}</span>
              <button
                onClick={logout}
                className="text-sm px-3 py-1 border rounded"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                to="/login"
                className="text-sm px-3 py-1 border rounded"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-sm px-3 py-1 border rounded"
              >
                Register
              </Link>
            </div>
          )}

          {/* Theme toggle button */}
          <button
            onClick={toggleTheme} // ✅ call toggleTheme from hook
            className="ml-2 px-2 py-1 border rounded"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </nav>
  );
}
