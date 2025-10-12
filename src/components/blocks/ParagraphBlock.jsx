// src/components/blocks/ParagraphBlock.jsx
import React from 'react';

// Component for rendering paragraph blocks with different alignment options
export default function ParagraphBlock({ text, alignLeft = false, align = 'justify' }) {
  // Determine alignment class based on align prop
  const alignmentClass = 
    align === 'left' ? 'text-left' : 
    align === 'right' ? 'text-right' : 
    align === 'center' ? 'text-center' :
    'text-justify'; // NYTimes style justified alignment

  return (
    <p className={`font-serif text-lg leading-relaxed text-gray-800 mb-8 ${alignmentClass}`}>
      {text}
    </p>
  );
}