// src/pages/base/Popovers.jsx
import React from "react";

export default function PopoversPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Popovers 示例</h1>
      <div className="relative inline-block">
        <button className="btn btn-primary">Click me</button>
        <div className="absolute left-0 mt-2 w-48 p-2 border rounded shadow-lg bg-base-100">
          这是 Popover 内容
        </div>
      </div>
    </div>
  );
}
