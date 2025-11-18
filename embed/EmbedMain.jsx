import React from 'react';
import { createRoot } from 'react-dom/client';
import StoryRenderer from '../src/components/StoryRenderer';
import '../src/index.css';

function EmbedApp() {
  // 示例静态内容或从父页面传递
  const data = JSON.parse(window.localStorage.getItem('storyData') || '[]');

  return (
    <div className="p-6 bg-white min-h-screen">
      <StoryRenderer data={data} />
    </div>
  )
}

createRoot(document.getElementById('root')).render(<EmbedApp />);
