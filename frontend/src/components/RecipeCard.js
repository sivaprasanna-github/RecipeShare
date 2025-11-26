// src/components/RecipeCard.js
import React from "react";

export default function RecipeCard({ recipe, onEdit, onDelete }) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden">

      {/* ⭐ Cloudinary Image Fix */}
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-48 object-cover"
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/300x200.png?text=No+Image";
        }}
      />

      <div className="p-4">
        <h2 className="text-xl font-bold dark:text-white">{recipe.title}</h2>

        <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
          🍽️ {recipe.category}
        </p>

        <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
          {recipe.description}
        </p>

        <div className="flex justify-between mt-4">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            onClick={() => onEdit(recipe._id)}
          >
            Edit
          </button>

          <button
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            onClick={() => onDelete(recipe._id)}
          >
            Delete
          </button>
        </div>
      </div>

    </div>
  );
}
