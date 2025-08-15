// src/pages/base/Spinners.jsx
import React from "react";

export default function SpinnersPage() {
  return (
    <div className="p-4 flex flex-col gap-4">
      <h1 className="text-2xl font-bold mb-4">Spinners 示例</h1>
      <div className="flex gap-4 items-center">
        <span className="loading loading-spinner loading-md"></span>
        <span className="loading loading-spinner loading-lg"></span>
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    </div>
  );
}
