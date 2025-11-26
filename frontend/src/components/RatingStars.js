// src/components/RatingStars.js
import React, { useState } from "react";
import API from "../api";
import toast from "react-hot-toast";

export default function RatingStars({ recipeId, initialAvg = "0.0", onRated }) {
  const [rating, setRating] = useState(0);
  const [avg, setAvg] = useState(initialAvg);

  const submit = async (value) => {
    try {
      setRating(value);
      await API.post(`/recipes/${recipeId}/rate`, { value });
      toast.success("Thanks for rating!");
      if (onRated) onRated();
    } catch (err) {
      toast.error("Please login to rate");
    }
  };

  return (
    <div className="flex items-center gap-3">
      <div className="flex">
        {[1,2,3,4,5].map((v) => (
          <button key={v} onClick={() => submit(v)} className={`text-xl ${v <= rating ? "text-yellow-400" : "text-gray-300"}`}>
            ★
          </button>
        ))}
      </div>
      <div className="text-sm text-gray-600">Avg: {avg}</div>
    </div>
  );
}
