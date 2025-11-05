// src/components/blocks/blocksVideo.jsx
import React from 'react';

// 把任意 YouTube 链接转成 embed 链接
function getEmbedUrl(url) {
  if (!url) return url;
  const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]+)/;
  const match = url.match(youtubeRegex);
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
}

export default function VideoBlock({ url, file, caption, align = 'center', className = '' }) {
  // 本地文件仍用原生 video
  const localSrc = file && URL.createObjectURL(file);
  const embedUrl = getEmbedUrl(url);

  // 占位
  if (!localSrc && !url) {
    return <div className="my-8 text-gray-400 text-center">(empty video block)</div>;
  }

  // 对齐样式
  const alignmentClass =
    align === 'left'  ? 'float-left mr-6 mb-4 max-w-md' :
    align === 'right' ? 'float-right ml-6 mb-4 max-w-md' :
    'mx-auto w-full max-w-4xl';

  return (
    <div className={`my-8 ${alignmentClass} ${className}`}>
      {localSrc ? (
        // 本地文件
        <video controls src={localSrc} className="rounded-lg w-full shadow-md" />
      ) : (
        // YouTube 嵌入
        <iframe
          src={embedUrl}
          className="rounded-lg w-full shadow-md"
          style={{ aspectRatio: '16 / 9' }}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}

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