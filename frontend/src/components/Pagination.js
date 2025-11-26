// src/components/Pagination.js
import React from "react";

export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  const arr = Array.from({ length: pages }, (_, i) => i + 1);
  return (
    <div className="flex gap-2 justify-center mt-6">
      {arr.map(p => (
        <button key={p} onClick={() => onChange(p)} className={`px-3 py-1 rounded ${p === page ? "bg-blue-600 text-white" : "bg-gray-100"}`}>
          {p}
        </button>
      ))}
    </div>
  );
}
