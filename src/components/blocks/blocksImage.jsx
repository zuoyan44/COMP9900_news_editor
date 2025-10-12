// src/components/blocks/blocksImage.jsx
import React from 'react';

// Component for rendering image blocks with alignment options
export default function ImageBlock({ url, file, caption, align = 'center' }) {
  // Determine image source from either URL or uploaded file
  const src = url || (file && URL.createObjectURL(file));
  
  // Show placeholder if no image source is available
  if (!src) return <div className="my-8 text-gray-400 text-center">(empty image block)</div>;

  // Determine alignment class based on align prop
  const alignmentClass = 
    align === 'left' ? 'float-left mr-6 mb-4 max-w-md' :
    align === 'right' ? 'float-right ml-6 mb-4 max-w-md' :
    'mx-auto w-full max-w-4xl';

  return (
    <figure className={`my-8 ${alignmentClass}`}>
      <img src={src} alt={caption || ''} className="rounded-lg w-full shadow-md" />
      {/* Display caption if provided, with matching alignment */}
      {caption && (
        <figcaption className={`text-sm text-gray-600 mt-3 ${
          align === 'left' ? 'text-left' : 
          align === 'right' ? 'text-right' : 'text-center'
        }`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}