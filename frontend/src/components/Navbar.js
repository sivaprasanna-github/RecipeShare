import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark mode
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div
          className="text-2xl font-bold cursor-pointer text-green-600 dark:text-green-400"
          onClick={() => navigate("/")}
        >
          Recipe<span className="text-orange-500">Share</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 dark:text-gray-200 font-medium">
          <Link to="/">Home</Link>
          <Link to="/recipes">Recipes</Link>
          {token && <Link to="/add">Add Recipe</Link>}
          {!token && (
            <>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
            </>
          )}

          {token && (
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          )}

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 dark:text-white"
          >
            {darkMode ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl dark:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-800 p-4 space-y-4 shadow">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/recipes" onClick={() => setMenuOpen(false)}>Recipes</Link>
          {token && <Link to="/add" onClick={() => setMenuOpen(false)}>Add Recipe</Link>}
          {!token && (
            <>
              <Link to="/register" onClick={() => setMenuOpen(false)}>Register</Link>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
            </>
          )}
          {token && (
            <button
              onClick={logout}
              className="w-full bg-red-500 text-white py-2 rounded-lg"
            >
              Logout
            </button>
          )}

          {/* Dark Mode Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-full bg-gray-200 dark:bg-gray-700 dark:text-white py-2 rounded-lg"
          >
            {darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>
        </div>
      )}
    </nav>
  );
}

