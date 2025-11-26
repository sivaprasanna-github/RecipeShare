// src/components/CategoriesFilter.js
import React from "react";

export default function CategoriesFilter({ categories = [], value, onChange }) {
  return (
    <div className="flex gap-3 flex-wrap">
      <button onClick={() => onChange("")} className={`px-3 py-1 rounded ${value === "" ? "bg-blue-600 text-white" : "bg-gray-100"}`}>All</button>
      {categories.map(c => (
        <button key={c} onClick={() => onChange(c)} className={`px-3 py-1 rounded ${value === c ? "bg-blue-600 text-white" : "bg-gray-100"}`}>{c}</button>
      ))}
    </div>
  );
}
