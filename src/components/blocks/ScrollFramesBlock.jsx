// src/components/blocks/ScrollFramesBlock.jsx
import React, { useEffect, useRef, useState } from 'react';

/**
 * ScrollFramesBlock
 * Renders a series of full-width image frames that fade in/out as user scrolls.
 * Each frame may contain overlay text.
 */
export default function ScrollFramesBlock({ frames = [], height = 1500, preload = true }) {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Preload all images for smoother transitions
  useEffect(() => {
    if (preload) {
      frames.forEach((f) => {
        const img = new Image();
        img.src = f.image;
      });
    }
  }, [frames, preload]);

  // Scroll listener to switch active frame smoothly
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function handleScroll() {
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const total = frames.length;
      if (total === 0) return;

      // Calculate the current scroll ratio
      const progress = Math.min(
        Math.max(0, viewportHeight - rect.top),
        rect.height + viewportHeight
      );
      //const progress = Math.min(Math.max(0, viewHeight - rect.top), rect.height + viewHeight);
      const ratio = progress / (rect.height + viewportHeight);
      const index = Math.floor(ratio * total);
      setActiveIndex(Math.min(index, total - 1));
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [frames]);

  if (!frames.length)
    return <div className="text-center text-gray-400 my-10">(empty scrollframes block)</div>;

  return (
    <div
      ref={containerRef}
      className="relative w-screen h-[150vh] overflow-hidden"
      style={{ height: `${height}px` }}
    >
      {frames.map((frame, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
            i === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div className="w-screen bg-black flex justify-center items-center overflow-hidden">
            <img
              src={frame.image}
              alt={`frame-${i}`}
              className="w-full h-auto object-center"
              style={{
                maxWidth: '100vw',
                height: 'auto',
                objectFit: 'contain',
              }}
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
