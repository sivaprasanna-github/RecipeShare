// src/components/Comments.js
import React, { useEffect, useState } from "react";
import API from "../api";
import toast from "react-hot-toast";

export default function Comments({ recipeId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const load = async () => {
    try {
      const res = await API.get(`/recipes/${recipeId}`);
      setComments(res.data.comments || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { load(); }, [recipeId]);

  const add = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post(`/recipes/${recipeId}/comment`, { text });
      setText("");
      setComments(res.data);
      toast.success("Comment added");
    } catch (err) {
      toast.error("Failed to add comment (login required)");
    }
  };

  return (
    <div>
      <h3 className="font-semibold mb-2">Comments</h3>

      <form onSubmit={add} className="mb-4">
        <textarea value={text} onChange={(e) => setText(e.target.value)} className="w-full p-2 border rounded mb-2" placeholder="Write a comment..." />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Add Comment</button>
      </form>

      <div className="space-y-3">
        {comments.map((c, i) => (
          <div key={i} className="p-3 bg-gray-50 rounded">
            <div className="text-sm text-gray-700">{c.text}</div>
            <div className="text-xs text-gray-400 mt-1">{new Date(c.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
