// src/pages/AddRecipe.js
import React, { useState } from "react";
import API from "../api";
import toast from "react-hot-toast";

export default function AddRecipe() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!category) {
      toast.error("Select a category!");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);

      formData.append(
        "ingredients",
        JSON.stringify(ingredients.split(",").map((i) => i.trim()))
      );

      formData.append(
        "steps",
        JSON.stringify(
          steps.split(".").map((s) => s.trim()).filter(Boolean)
        )
      );

      formData.append("category", category);

      if (image) formData.append("image", image);

      await API.post("/recipes", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("🎉 Recipe Added Successfully!");
      window.location.href = "/recipes";
    } catch (err) {
      console.error(err);
      toast.error("Failed to add recipe");
    }
  };

  return (
    <div className="flex justify-center py-10 px-4">
      <form
        onSubmit={onSubmit}
        className="bg-white dark:bg-gray-900 w-full max-w-lg p-6 shadow-xl rounded-2xl"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-green-600">
          ➕ Add New Recipe
        </h2>

        {/* Title */}
        <input
          className="w-full p-3 border mb-4 rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-700"
          placeholder="Recipe Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        {/* Description */}
        <textarea
          className="w-full p-3 border mb-4 rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-700"
          placeholder="Short Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        {/* Ingredients */}
        <textarea
          className="w-full p-3 border mb-4 rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-700"
          placeholder="Ingredients (comma separated)"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          required
        />

        {/* Steps */}
        <textarea
          className="w-full p-3 border mb-4 rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-700"
          placeholder="Steps (separate with periods)"
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
          required
        />

        {/* Category */}
        <select
          className="w-full p-3 border mb-4 rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-700"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Select Category</option>
          <option value="Breakfast">Breakfast</option>
          <option value="Lunch">Lunch</option>
          <option value="Snacks">Snacks</option>
          <option value="Dinner">Dinner</option>
        </select>

        {/* Image Upload */}
        <input
          type="file"
          accept="image/*"
          className="w-full p-3 border mb-4 rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-700"
          onChange={(e) => {
            setImage(e.target.files[0]);
            setPreview(URL.createObjectURL(e.target.files[0]));
          }}
        />

        {/* Preview */}
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="w-full h-48 object-cover rounded-lg mb-4 border"
          />
        )}

        <button
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold shadow-md"
          type="submit"
        >
          Submit Recipe
        </button>
      </form>
    </div>
  );
}
