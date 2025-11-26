// src/pages/RecipeDetails.js
import React, { useEffect, useState } from "react";
import API from "../api";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import RatingStars from "../components/RatingStars";
import Comments from "../components/Comments";

export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await API.get(`/recipes/${id}`);
      setRecipe(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load recipe");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [id]);

  const toggleLike = async () => {
    try {
      const res = await API.post(`/recipes/${id}/like`);
      // server responds with { likes, liked }
      await load();
      toast.success("Toggled like");
    } catch (err) {
      toast.error("Failed to like (login required)");
    }
  };

  const toggleFavorite = async () => {
    try {
      await API.post(`/recipes/${id}/favorite`);
      await load();
      toast.success("Added to favorites");
    } catch (err) {
      toast.error("Failed (login required)");
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (!recipe) return <div className="p-6">Not found</div>;

  // compute avg rating
  const avg = recipe.ratings && recipe.ratings.length ? (recipe.ratings.reduce((s,r) => s + r.value, 0) / recipe.ratings.length).toFixed(1) : "0.0";

  return (
    <div className="max-w-4xl mx-auto p-6">
      {recipe.image && <img src={`http://localhost:5000${recipe.image}`} alt={recipe.title} className="w-full h-80 object-cover rounded-lg mb-4" />}

      <div className="flex justify-between items-start">
        <h1 className="text-3xl font-bold">{recipe.title}</h1>

        <div className="flex items-center gap-3">
          <button onClick={toggleLike} className="px-3 py-2 rounded bg-red-100">❤️ {recipe.likes || 0}</button>
          <button onClick={toggleFavorite} className="px-3 py-2 rounded bg-yellow-100">⭐ Fav {recipe.favoritesCount || 0}</button>
        </div>
      </div>

      <p className="mt-3 text-gray-700">{recipe.description}</p>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold">Ingredients</h3>
          <ul className="list-disc ml-5 mt-2">
            {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Steps</h3>
          <ol className="list-decimal ml-5 mt-2">
            {recipe.steps.map((s, i) => <li key={i} className="mb-2">{s}</li>)}
          </ol>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <RatingStars recipeId={id} initialAvg={avg} onRated={load} />
      </div>

      <div className="mt-6">
        <Comments recipeId={id} />
      </div>
    </div>
  );
}
