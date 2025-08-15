// src/pages/base/SmartTable.jsx
import React, { useState } from "react";

export default function SmartTablePage() {
  const [data] = useState([
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Charlie", age: 22 },
  ]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Smart Table 示例</h1>
      <table className="table w-full border">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          {data.map(d => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.name}</td>
              <td>{d.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
