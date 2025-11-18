// src/EditorApp.jsx
import React, { useState, useEffect } from 'react';
import StoryEditor from './components/StoryEditor';
import StoryRenderer from './components/StoryRenderer';

export default function EditorApp({ initialData = [], onSave }) {
  const [blocks, setBlocks] = useState(initialData);
  const [bgColor, setBgColor] = useState('#e3eac6ff');

  // Initialize default blocks if empty
  useEffect(() => {
    if (blocks.length === 0) {
      setBlocks([
        { id: 't1', type: 'title', size: 'h1', text: 'Newsworthy Editor', align: 'center', color: '#000', bold: true, fontFamily: '' },
        { id: 'p1', type: 'paragraph', html: '<p>Paragraph 1: This is sample text.</p>', textAlign: 'justify', lineHeight: '1.75' }
      ]);
    }
  }, []);

  /* ---------------- Block manipulation ---------------- */
  const updateBlock = (index, patch, replaceAll = false) => {
    if (replaceAll) {
      setBlocks(patch.blocks);
      return;
    }
    setBlocks(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], ...patch };
      return copy;
    });
  };

  const removeBlock = (index) => {
    setBlocks(prev => {
      const copy = [...prev];
      copy.splice(index, 1);
      return copy;
    });
  };

  const moveBlockUp = (index) => {
    if (index === 0) return;
    setBlocks(prev => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(index - 1, 0, item);
      return copy;
    });
  };

  const moveBlockDown = (index) => {
    setBlocks(prev => {
      if (index >= prev.length - 1) return prev;
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(index + 1, 0, item);
      return copy;
    });
  };

  // Save blocks back to CMS (or parent window)
  const handleSave = () => {
    const payload = { blocks, bgColor };
    if (onSave) {
      onSave(payload);
    } else if (window.parent) {
      window.parent.postMessage({ type: 'EDITOR_SAVE', payload }, '*');
    } else {
      console.log('Save payload:', payload);
    }
  };

  /* ---------------- Render ---------------- */
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Left editor */}
      <div className="w-1/4 border-r border-gray-200 p-4 overflow-y-auto max-h-screen sticky top-0 self-start bg-white">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Editor</h2>
        <StoryEditor
          blocks={blocks}
          onUpdateBlock={updateBlock}
          onRemoveBlock={removeBlock}
          onMoveUp={moveBlockUp}
          onMoveDown={moveBlockDown}
        />
        <button
          onClick={handleSave}
          className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Save to CMS
        </button>
      </div>

      {/* Middle preview */}
      <div className="flex-1 p-6 overflow-y-auto" style={{ backgroundColor: bgColor }}>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Preview</h2>
        <StoryRenderer data={blocks} />
      </div>

      {/* Right controls */}
      <div className="w-1/4 border-l border-gray-200 p-4 overflow-y-auto max-h-screen sticky top-0 self-start bg-white">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">Controls</h2>
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Preview Background</label>
          <input
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            className="w-full h-12 p-1 rounded-lg border border-gray-300 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
