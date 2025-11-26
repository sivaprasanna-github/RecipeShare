// src/pages/Favorites.js
import React, { useEffect, useState } from "react";
import API from "../api";
import RecipeCard from "../components/RecipeCard";
import toast from "react-hot-toast";

export default function Favorites() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get("/users/me/favorites"); // you need to implement backend for user favorites
        setRecipes(res.data || []);
      } catch (err) {
        toast.error("Failed to load favourites");
      }
    };
    load();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Favorites</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map(r => <RecipeCard key={r._id} recipe={r} onEdit={()=>{}} onDelete={()=>{}} />)}
      </div>
    </div>
  );
}
