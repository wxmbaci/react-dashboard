// src/pages/base/Placeholders.jsx
import React from "react";

export default function PlaceholdersPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Placeholders 示例</h1>
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="h-6 bg-base-200 rounded animate-pulse"></div>
        ))}
      </div>
    </div>
  );
}
