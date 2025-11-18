//editor/EditorMain.jsx
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import StoryEditor from '../src/components/StoryEditor';
import '../src/index.css';

function EditorApp() {
  const [blocks, setBlocks] = useState([
    { id: 't1', type: 'title', text: 'Newsworthy Editor', align: 'center', color: '#000' }
  ]);

  useEffect(() => {
    // 保存到 localStorage，用于 iframe EmbedApp 读取
    window.localStorage.setItem('storyData', JSON.stringify(blocks));
  }, [blocks]);

  return (
    <div className="flex min-h-screen">
      {/* 左侧编辑器 */}
      <div className="w-1/3 p-4 border-r">
        <StoryEditor blocks={blocks} onUpdateBlock={(i,p)=>{ setBlocks(prev => { const copy=[...prev]; copy[i]={...copy[i],...p}; return copy; }); }} />
      </div>

      {/* 右侧嵌入 iframe 实时预览 */}
      <div className="flex-1 p-4">
        <iframe
          src="/embed.html"
          title="Preview"
          className="w-full h-[90vh] border rounded"
        />
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<EditorApp />);
