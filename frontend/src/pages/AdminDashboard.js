// src/pages/AdminDashboard.js
import React, { useEffect, useState } from "react";
import API from "../api";
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const [recipes, setRecipes] = useState([]);

  const load = async () => {
    try {
      const res = await API.get("/recipes");
      setRecipes(res.data.items || res.data || []);
    } catch (err) {
      toast.error("Failed to load");
    }
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!window.confirm("Delete recipe?")) return;
    try {
      await API.delete(`/recipes/${id}`);
      toast.success("Deleted");
      load();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <div className="grid grid-cols-1 gap-3">
        {recipes.map(r => (
          <div key={r._id} className="p-3 border rounded flex justify-between items-center">
            <div>
              <div className="font-semibold">{r.title}</div>
              <div className="text-sm text-gray-500">{r.createdAt}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => window.open(`/edit/${r._id}`)} className="px-3 py-1 rounded bg-yellow-200">Edit</button>
              <button onClick={() => remove(r._id)} className="px-3 py-1 rounded bg-red-200">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
