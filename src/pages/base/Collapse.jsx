// src/pages/base/Collapse.jsx
import React from "react";

export default function CollapsePage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Collapse 示例</h1>

      <div className="collapse border border-base-300 rounded mb-2">
        <input type="checkbox" className="peer" />
        <div className="collapse-title bg-base-200 font-medium">Collapse Item 1</div>
        <div className="collapse-content bg-base-100">这里是 Collapse Item 1 的内容。</div>
      </div>

      <div className="collapse border border-base-300 rounded mb-2">
        <input type="checkbox" className="peer" />
        <div className="collapse-title bg-base-200 font-medium">Collapse Item 2</div>
        <div className="collapse-content bg-base-100">这里是 Collapse Item 2 的内容。</div>
      </div>
    </div>
  );
}
