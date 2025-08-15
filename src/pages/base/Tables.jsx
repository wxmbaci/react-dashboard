// src/pages/base/Tables.jsx
import React from "react";

export default function TablesPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Tables 示例</h1>
      <table className="table w-full border">
        <thead>
          <tr>
            <th>Header 1</th>
            <th>Header 2</th>
            <th>Header 3</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 5 }).map((_, idx) => (
            <tr key={idx}>
              <td>Row {idx+1} - Col 1</td>
              <td>Row {idx+1} - Col 2</td>
              <td>Row {idx+1} - Col 3</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
