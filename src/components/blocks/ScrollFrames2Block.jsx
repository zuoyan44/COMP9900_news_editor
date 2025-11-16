// src/components/blocks/ScrollFrames2Block.jsx
import React, { useEffect, useRef, useState } from 'react';

export default function ScrollFrames2Block({ frames = [], height = 600, preload = true }) {
  // 限制最多只能有 2 张图
  const limitedFrames = frames.slice(0, 2);

  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Preload images
  useEffect(() => {
    if (preload) {
      limitedFrames.forEach((f) => {
        const img = new Image();
        img.src = f.image;
      });
    }
  }, [limitedFrames, preload]);

  // Basic scroll-based switch (old version)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function handleScroll() {
      const rect = container.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      const total = limitedFrames.length;

      if (total === 0) return;

      const progress = Math.min(
        Math.max(0, viewHeight - rect.top),
        rect.height + viewHeight
      );

      const ratio = progress / (rect.height + viewHeight);
      const index = Math.floor(ratio * total);

      setActiveIndex(Math.min(index, total - 1));
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [limitedFrames]);

  if (limitedFrames.length === 0)
    return <div className="text-center text-gray-400 my-10">(empty scrollframes2)</div>;

  return (
    <div
      ref={containerRef}
      className="relative w-full min-w-full overflow-hidden"
      style={{ height: `${height}px` }}
    >
      {limitedFrames.map((frame, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
            i === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div className="w-full h-full flex justify-center items-center overflow-hidden min-w-full">
            <img
              src={frame.image}
              alt=""
              className="w-full h-auto object-cover block"
            />
          </div>

          {frame.text && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-8 py-4 rounded-lg max-w-[70%] text-center text-lg leading-relaxed shadow-lg">
              {frame.text}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}