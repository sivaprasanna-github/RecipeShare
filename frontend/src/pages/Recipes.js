// src/pages/Recipes.js
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../api";
import RecipeCard from "../components/RecipeCard";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();

  // ⭐ Extract query params
  const queryParams = new URLSearchParams(location.search);
  const search = queryParams.get("search") || "";
  const category = queryParams.get("category") || "";
  const type = queryParams.get("type") || "";

  // ⭐ Load recipes when filters change
  useEffect(() => {
    async function load() {
      try {
        setLoading(true);

        const res = await API.get("/recipes", {
          params: {
            search,
            category,
            type,
          },
        });

        setRecipes(res.data.items || []);
        setLoading(false);
      } catch (err) {
        console.error(err);
        alert("Failed to load recipes");
        setLoading(false);
      }
    }

    load();
  }, [search, category, type]); // <--- No warning now!

  // ⭐ Delete Recipe
  const deleteRecipe = async (id) => {
    if (!window.confirm("Delete this recipe?")) return;

    try {
      await API.delete(`/recipes/${id}`);
      setRecipes((prev) => prev.filter((r) => r._id !== id));
      alert("Recipe deleted");
    } catch (err) {
      alert("Failed to delete recipe");
    }
  };

  return (
    <div className="p-6">
      {/* Title */}
      <h1 className="text-3xl font-bold text-center mb-4 text-gray-800 dark:text-white">
        🍽️ Recipes
      </h1>

      {/* Filters info */}
      {(category || type || search) && (
        <div className="text-center mb-4 text-gray-600 dark:text-gray-300">
          <span className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full">
            {category && `Category: ${category}`}
            {type && `Type: ${type}`}
            {search && `Search: ${search}`}
          </span>
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <p className="text-center text-gray-600 dark:text-gray-300 text-lg">
          Loading recipes...
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.length === 0 ? (
            <p className="text-center text-gray-500 text-lg col-span-full">
              No recipes found.
            </p>
          ) : (
            recipes.map((r) => (
              <RecipeCard
                key={r._id}
                recipe={r}
                onEdit={(id) => (window.location.href = `/edit/${id}`)}
                onDelete={deleteRecipe}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
