// src/pages/base/ListGroup.jsx
import React from "react";

export default function ListGroupPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">List Group 示例</h1>
      <ul className="menu bg-base-100 w-56 rounded-lg">
        {["Item 1","Item 2","Item 3"].map((item, idx) => (
          <li key={idx} className="px-4 py-2 hover:bg-base-200 cursor-pointer">{item}</li>
        ))}
      </ul>
    </div>
  );
}
