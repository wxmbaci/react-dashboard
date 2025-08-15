// src/pages/base/Breadcrumb.jsx
import React from "react";
// import { Breadcrumb } from "daisyui";

export default function BreadcrumbPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Breadcrumb 示例</h1>
      <div className="breadcrumb">
        <a>首页</a> / <a>库</a> / <a>组件</a> / <span>当前页面</span>
      </div>
    </div>
  );
}
