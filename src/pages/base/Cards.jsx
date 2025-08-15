// src/pages/base/Cards.jsx
import React from "react";

export default function CardsPage() {
  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      {[1,2,3].map(i => (
        <div key={i} className="card bg-base-100 shadow-md p-4">
          <h2 className="font-bold text-lg mb-2">Card {i}</h2>
          <p>这是一张示例卡片内容。</p>
        </div>
      ))}
    </div>
  );
}
