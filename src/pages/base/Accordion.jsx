// src/pages/base/Accordion.jsx
import React from "react";

export default function AccordionPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Accordion 示例</h1>

      <div className="accordion w-full border rounded-lg overflow-hidden">
        <div tabIndex={0} className="accordion-item border-b border-base-300">
          <div className="accordion-header px-4 py-2 cursor-pointer bg-base-200 font-medium">
            Accordion Item 1
          </div>
          <div className="accordion-body px-4 py-2 bg-base-100">
            这是 Accordion Item 1 的内容。
          </div>
        </div>

        <div tabIndex={1} className="accordion-item border-b border-base-300">
          <div className="accordion-header px-4 py-2 cursor-pointer bg-base-200 font-medium">
            Accordion Item 2
          </div>
          <div className="accordion-body px-4 py-2 bg-base-100">
            这是 Accordion Item 2 的内容。
          </div>
        </div>

        <div tabIndex={2} className="accordion-item">
          <div className="accordion-header px-4 py-2 cursor-pointer bg-base-200 font-medium">
            Accordion Item 3
          </div>
          <div className="accordion-body px-4 py-2 bg-base-100">
            这是 Accordion Item 3 的内容。
          </div>
        </div>
      </div>
    </div>
  );
}
