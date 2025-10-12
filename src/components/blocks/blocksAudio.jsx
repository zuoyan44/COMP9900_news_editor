// src/components/blocks/blocksAudio.jsx
import React from 'react';

// Component for rendering audio blocks with alignment options
export default function AudioBlock({ url, file, caption, align = 'center' }) {
  // Determine audio source from either URL or uploaded file
  const src = url || (file && URL.createObjectURL(file));
  
  // Show placeholder if no audio source is available
  if (!src) return <div className="my-8 text-gray-400 text-center">(empty audio block)</div>;

  // Determine alignment class based on align prop
  const alignmentClass = 
    align === 'left' ? 'float-left mr-6 mb-4 max-w-md' :
    align === 'right' ? 'float-right ml-6 mb-4 max-w-md' :
    'mx-auto w-full max-w-4xl';

  return (
    <div className={`my-8 ${alignmentClass}`}>
      <audio controls src={src} className="w-full" />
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