// src/pages/base/Pagination.jsx
import React from "react";

export default function PaginationPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Pagination 示例</h1>
      <div className="btn-group">
        <button className="btn btn-outline">«</button>
        {[1,2,3,4,5].map(n => (
          <button key={n} className="btn btn-outline">{n}</button>
        ))}
        <button className="btn btn-outline">»</button>
      </div>
    </div>
  );
}
