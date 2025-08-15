// src/pages/base/SmartPagination.jsx
import React, { useState } from "react";

export default function SmartPaginationPage() {
  const [page, setPage] = useState(1);
  const total = 10;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Smart Pagination 示例</h1>
      <div className="btn-group">
        <button className="btn btn-outline" disabled={page === 1} onClick={() => setPage(p => p - 1)}>«</button>
        {Array.from({ length: total }).map((_, idx) => (
          <button
            key={idx}
            className={`btn btn-outline ${page === idx + 1 ? "btn-active" : ""}`}
            onClick={() => setPage(idx + 1)}
          >
            {idx + 1}
          </button>
        ))}
        <button className="btn btn-outline" disabled={page === total} onClick={() => setPage(p => p + 1)}>»</button>
      </div>
      <div className="mt-4">当前页: {page}</div>
    </div>
  );
}
