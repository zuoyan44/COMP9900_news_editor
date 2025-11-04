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
  const mdCols = cols.md != null ? clamp(cols.md) : null;
  const lgCols = cols.lg != null ? clamp(cols.lg) : null;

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
  const mdClass = mdCols ? `md:${toGridCols(mdCols)}` : '';
  const lgClass = lgCols ? `lg:${toGridCols(lgCols)}` : '';

  return (
    <div className={`w-full mx-auto ${gap}`}>
      <div className={`grid ${baseClass} ${mdClass} ${lgClass} ${gap}`}>
        {images.map((src, i) => (
          <figure
            key={i}
            className={`relative w-full overflow-hidden ${rounded} bg-black`}
          >
            <img
              src={src}
              alt={captions?.[i] ? captions[i] : `image-${i}`}
              className="w-full h-full object-cover block"
              style={{ aspectRatio: aspect }}
              loading="lazy"
              draggable={false}
            />
            {captions?.[i] && (
              <figcaption className="absolute bottom-2 left-2 right-2 bg-black/60 text-white text-sm px-2 py-1 rounded">
                {captions[i]}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}
