// src/components/blocks/ParagraphBlock.jsx
import React from 'react';

export default function ParagraphBlock({
  text,
  align = 'justify',
  fontSize = 16,
  color = '#000000',
  fontWeight = 'normal',
  underline = false,
  italic = false,
  fontFamily = 'serif'
}) {
  const alignmentClass =
    align === 'left' ? 'text-left' :
    align === 'right' ? 'text-right' :
    align === 'center' ? 'text-center' :
    'text-justify';

  const textStyle = {
    fontSize: `${fontSize}px`,
    color,
    fontWeight,
    textDecoration: underline ? 'underline' : 'none',
    fontStyle: italic ? 'italic' : 'normal',
    fontFamily,
    lineHeight: '1.75'
  };

  return (
    <p
      className={`leading-relaxed mb-8 ${alignmentClass}`}
      style={textStyle}
    >
      {text}
    </p>
  );
}
