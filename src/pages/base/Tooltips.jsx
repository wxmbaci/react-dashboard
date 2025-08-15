// src/pages/base/Tooltips.jsx
import React from "react";

export default function TooltipsPage() {
  return (
    <div className="p-4 flex flex-col gap-4">
      <h1 className="text-2xl font-bold mb-4">Tooltips 示例</h1>
      <div className="flex gap-4">
        <button className="btn tooltip" data-tip="这是提示信息">Hover me</button>
        <button className="btn tooltip tooltip-bottom" data-tip="底部提示">Bottom</button>
        <button className="btn tooltip tooltip-left" data-tip="左侧提示">Left</button>
        <button className="btn tooltip tooltip-right" data-tip="右侧提示">Right</button>
      </div>
    </div>
  );
}
