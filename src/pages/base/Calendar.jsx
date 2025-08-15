// src/pages/base/Calendar.jsx
import React from "react";

export default function CalendarPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Calendar 示例</h1>
      <div className="grid grid-cols-7 gap-2 text-center">
        {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(day => (
          <div key={day} className="font-bold">{day}</div>
        ))}
        {Array.from({length: 30}, (_, i) => i+1).map(date => (
          <div key={date} className="border p-2 rounded">{date}</div>
        ))}
      </div>
    </div>
  );
}
