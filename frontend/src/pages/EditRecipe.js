import React, { useEffect, useState } from "react";
import API from "../api";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);

  // ⭐ Load existing recipe
  useEffect(() => {
    const loadRecipe = async () => {
      try {
        const r = await API.get(`/recipes/${id}`);

        setTitle(r.data.title);
        setDescription(r.data.description);
        setIngredients(r.data.ingredients.join(", "));
        setSteps(r.data.steps.join(". "));
        setPreview(r.data.image ? r.data.image : null);

        setLoading(false);
      } catch (err) {
        toast.error("Failed to load recipe");
        navigate("/recipes");
      }
    };

    loadRecipe();
  }, [id, navigate]);

  // ⭐ Submit updated recipe
  const onSubmit = async (e) => {
    e.preventDefault();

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

      if (image) {
        formData.append("image", image);
      }

      await API.put(`/recipes/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Recipe updated!");
      navigate("/recipes");

    } catch (err) {
      console.error(err);
      toast.error("Failed to update recipe");
    }
  };

  if (loading) {
    return <p className="text-center mt-10 text-gray-600">Loading...</p>;
  }

  return (
    <div className="flex justify-center mt-10">
      <form
        onSubmit={onSubmit}
        className="bg-white w-96 p-6 shadow-lg rounded-xl"
      >
        <h2 className="text-2xl font-bold mb-4">Edit Recipe</h2>

        {/* Title */}
        <input
          className="w-full p-2 border mb-3 rounded"
          placeholder="Recipe Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        {/* Description */}
        <textarea
          className="w-full p-2 border mb-3 rounded"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        {/* Ingredients */}
        <input
          className="w-full p-2 border mb-3 rounded"
          placeholder="Ingredients (comma separated)"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          required
        />

        {/* Steps */}
        <textarea
          className="w-full p-2 border mb-3 rounded"
          placeholder="Steps (separate with periods)"
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
          required
        />

        {/* Image Upload */}
        <input
          type="file"
          accept="image/*"
          className="w-full p-2 border mb-3 rounded"
          onChange={(e) => {
            setImage(e.target.files[0]);
            setPreview(URL.createObjectURL(e.target.files[0]));
          }}
        />

        {/* Preview */}
        {preview && (
          <img
            src={preview}
            alt="preview"
            className="w-full h-40 object-cover rounded mb-3"
          />
        )}

        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Update Recipe
        </button>
      </form>
    </div>
  );
}
