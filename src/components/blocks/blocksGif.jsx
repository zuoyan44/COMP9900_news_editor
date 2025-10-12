// src/components/blocks/blocksGif.jsx
import React from 'react';

// Component for rendering GIF blocks with alignment options
export default function GifBlock({ url, file, caption, align = 'center' }) {
  // Determine GIF source from either URL or uploaded file
  const src = url || (file && URL.createObjectURL(file));
  
  // Show placeholder if no GIF source is available
  if (!src) return <div className="my-8 text-gray-400 text-center">(empty GIF block)</div>;

  // Determine alignment class based on align prop
  const alignmentClass = 
    align === 'left' ? 'float-left mr-6 mb-4 max-w-md' :
    align === 'right' ? 'float-right ml-6 mb-4 max-w-md' :
    'mx-auto w-full max-w-4xl';

  return (
    <div className={`my-8 ${alignmentClass}`}>
      <img src={src} alt={caption || ''} className="rounded-lg w-full shadow-md" />
      {/* Display caption if provided, with matching alignment */}
      {caption && (
        <div className={`text-sm text-gray-600 mt-3 ${
          align === 'left' ? 'text-left' : 
          align === 'right' ? 'text-right' : 'text-center'
        }`}>
          {caption}
        </div>
      )}
    </div>
  );
}