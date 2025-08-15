// src/pages/base/VirtualScroller.jsx
import React from "react";

export default function VirtualScrollerPage() {
  const items = Array.from({ length: 1000 }, (_, idx) => `Item ${idx + 1}`);
  return (
    <div className="p-4 h-[500px] overflow-auto border">
      <h1 className="text-2xl font-bold mb-4">Virtual Scroller 示例</h1>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="p-2 border rounded">{item}</div>
        ))}
      </div>
    </div>
  );
}
