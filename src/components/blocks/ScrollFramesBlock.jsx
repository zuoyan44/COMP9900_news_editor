// src/components/blocks/ScrollFramesBlock.jsx
import React, { useEffect, useRef, useState } from "react";

export default function ScrollFramesBlock({ frames = [], preload = true }) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [imgHeight, setImgHeight] = useState(400);

  // preload images
  useEffect(() => {
    if (preload) {
      frames.forEach((f) => {
        const img = new Image();
        img.src = f.image;
      });
    }
  }, [frames, preload]);

  // compute image height on load + resize
  useEffect(() => {
    if (!frames[0]) return;

    const compute = () => {
      if (!containerRef.current) return;

      const img = new Image();
      img.src = frames[0].image;

      img.onload = () => {
        const ratio = img.height / img.width;     // maintain correct aspect ratio
        const w = containerRef.current.offsetWidth;
        setImgHeight(w * ratio);                  // update height dynamically
      };
    };

    compute();                                    // initial calculation
    window.addEventListener("resize", compute);   // recalc on window resize

    return () => window.removeEventListener("resize", compute);
  }, [frames]);

  // scroll progress
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function handleScroll() {
      const rect = container.getBoundingClientRect();
      const scrollTop = -rect.top;
      const scrollRange = rect.height - window.innerHeight;

      const p = Math.min(Math.max(scrollTop / scrollRange, 0), 1);
      setProgress(p);
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!frames.length) return null;

  const total = frames.length;
  const current = progress * (total - 1);

  return (
    <div ref={containerRef} className="w-full my-6">
      {frames.map((frame, i) => {
        // smooth crossfade
        const opacity = Math.max(1 - Math.abs(current - i), 0);

        return (
          <div
            key={i}
            className="relative w-full mb-4 transition-opacity duration-300"
            style={{
              opacity,
              height: imgHeight,
            }}
          >
            {/* IMAGE */}
            <img
              src={frame.image}
              className="w-full h-full object-cover"
              alt=""
            />

            {/* CENTERED TEXT */}
            {frame.text && (
              <div
                className="
                  absolute top-1/2 left-1/2
                  -translate-x-1/2 -translate-y-1/2
                  bg-black/60 text-white px-6 py-3 rounded-lg shadow-lg
                "
              >
                {frame.text}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}