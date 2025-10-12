// src/components/blocks/TitleBlock.jsx
import React from 'react';

// Component for rendering title blocks with different sizes and alignment
export default function TitleBlock({ size = 'h1', text, alignLeft = false, align = 'center' }) {
  // Determine alignment class based on align prop
  const alignmentClass = 
    align === 'left' ? 'text-left' : 
    align === 'right' ? 'text-right' : 
    'text-center';

  // Determine size class based on size prop
  const sizeClass = 
    size === 'h1' ? 'text-4xl md:text-5xl leading-tight' :
    size === 'h2' ? 'text-3xl md:text-4xl leading-snug' :
    'text-2xl md:text-3xl leading-snug';

  // Combine classes for final styling
  const className = `font-serif font-bold text-gray-900 mb-8 ${alignmentClass} ${sizeClass}`;

  // Render appropriate heading element based on size
  if (size === 'h1') {
    return <h1 className={className}>{text}</h1>;
  } else if (size === 'h2') {
    return <h2 className={className}>{text}</h2>;
  } else {
    return <h3 className={className}>{text}</h3>;
  }
}