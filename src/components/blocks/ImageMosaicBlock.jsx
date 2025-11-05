// src/components/blocks/ImageMosaicBlock.jsx
import React from 'react';

export default function ImageMosaicBlock({
  images = [],
  captions = [],
  cols = { base: 2, md: 2, lg: 3 },
  gap = 'gap-4',
  rounded = 'rounded-lg',
  aspect = '1 / 1'
}) {
  if (!images.length) {
    return (
      <div className="text-center text-gray-400 my-10">
        (empty image mosaic)
      </div>
    );
  }

  const clamp = (n) => Math.max(1, Math.min(6, parseInt(n || 0, 10) || 1));
  const baseCols = clamp(cols.base ?? 2);
  const mdCols   = cols.md != null ? clamp(cols.md) : null;
  const lgCols   = cols.lg != null ? clamp(cols.lg) : null;

  const toGridCols = (n) => {
    switch (n) {
      case 1: return 'grid-cols-1';
      case 2: return 'grid-cols-2';
      case 3: return 'grid-cols-3';
      case 4: return 'grid-cols-4';
      case 5: return 'grid-cols-5';
      default: return 'grid-cols-6';
    }
  };

  const baseClass = toGridCols(baseCols);
  const mdClass   = mdCols ? `md:${toGridCols(mdCols)}` : '';
  const lgClass   = lgCols ? `lg:${toGridCols(lgCols)}` : '';

  return (
    <div className={`w-full mx-auto ${gap}`}>
      <div className={`grid ${baseClass} ${mdClass} ${lgClass} ${gap}`}>
        {images.map((src, i) => (
          <figure
            key={i}
            className={`relative group w-full overflow-hidden ${rounded} bg-black`}
          >
            <img
              src={src}
              alt={captions?.[i] ? captions[i] : `image-${i}`}
              className="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-[1.02]"
              style={{ aspectRatio: aspect }}
              loading="lazy"
              draggable={false}
            />

            {captions?.[i] && (
              <div
                className="
                  pointer-events-none
                  absolute inset-0
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-200
                  bg-gradient-to-t from-black/70 via-black/0 to-black/0
                  flex items-end
                "
              >
                <div className="text-white text-sm px-3 py-2 m-2 rounded bg-black/60">
                  {captions[i]}
                </div>
              </div>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}
