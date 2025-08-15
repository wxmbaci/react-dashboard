// src/pages/base/Progress.jsx
import React from "react";

export default function ProgressPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Progress 示例</h1>
      <div className="space-y-2">
        {[25, 50, 75, 100].map((value, idx) => (
          <progress key={idx} className="progress w-full" value={value} max="100"></progress>
        ))}
      </div>
    </div>
  );
}
