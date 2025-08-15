// src/pages/base/NavsTabs.jsx
import React, { useState } from "react";

export default function NavsTabsPage() {
  const [active, setActive] = useState(0);
  const tabs = ["Tab 1","Tab 2","Tab 3"];
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Navs & Tabs 示例</h1>

      <div className="tabs mb-4">
        {tabs.map((tab, idx) => (
          <a
            key={idx}
            className={`tab tab-bordered ${active === idx ? "tab-active" : ""}`}
            onClick={() => setActive(idx)}
          >
            {tab}
          </a>
        ))}
      </div>

      <div className="p-4 border rounded">{`当前选中: ${tabs[active]}`}</div>
    </div>
  );
}
