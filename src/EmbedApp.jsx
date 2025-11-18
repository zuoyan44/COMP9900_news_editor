// src/EmbedApp.jsx
import React, { useState, useEffect } from 'react';
import StoryRenderer from './components/StoryRenderer';

/**
 * EmbedApp 用于最终发布，只渲染内容
 * - 接收 initialData（blocks JSON）
 * - 支持动态背景颜色
 * - 可嵌入 iframe 或直接页面
 */
export default function EmbedApp({ initialData = [], initialBgColor = '#ffffff' }) {
  const [blocks, setBlocks] = useState(initialData);
  const [bgColor, setBgColor] = useState(initialBgColor);

  // 监听来自外部传入的数据（可选）
  useEffect(() => {
    const handleMessage = (e) => {
      const { type, payload } = e.data || {};
      if (type === 'EMBED_UPDATE') {
        if (payload.blocks) setBlocks(payload.blocks);
        if (payload.bgColor) setBgColor(payload.bgColor);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div className="embed-wrapper" style={{ backgroundColor: bgColor, padding: '20px' }}>
      <StoryRenderer data={blocks} />
    </div>
  );
}
