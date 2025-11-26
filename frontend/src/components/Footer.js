import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* Left Section */}
        <div>
          <h1 className="text-2xl font-bold text-white">
            Recipe<span className="text-orange-400">Share</span>
          </h1>
          <p className="mt-3 text-sm">
            Discover, cook, share and enjoy tasty recipes every day.
            Built with ❤️ by Siva.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Quick Links</h3>

          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-orange-400">Home</Link></li>
            <li><Link to="/recipes" className="hover:text-orange-400">Recipes</Link></li>
            <li><Link to="/add" className="hover:text-orange-400">Add Recipe</Link></li>
            <li><Link to="/login" className="hover:text-orange-400">Login</Link></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Follow Me</h3>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"
              className="hover:text-orange-400 text-xl">🌐</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"
              className="hover:text-orange-400 text-xl">🐦</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"
              className="hover:text-orange-400 text-xl">📸</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer"
              className="hover:text-orange-400 text-xl">▶️</a>
          </div>
        </div>

      </div>

      <p className="text-center text-sm text-gray-500 mt-10">
        © 2025 RecipeShare — All Rights Reserved.
      </p>
    </footer>
  );
}
