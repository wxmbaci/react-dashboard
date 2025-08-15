// src/pages/base/Carousel.jsx
import React from "react";

export default function CarouselPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Carousel 示例</h1>
      <div className="carousel w-full rounded-lg overflow-hidden">
        {[1,2,3].map(i => (
          <div key={i} className="carousel-item w-full">
            <img src={`https://picsum.photos/800/200?random=${i}`} alt={`Slide ${i}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
