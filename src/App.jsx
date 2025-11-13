import React, { useState, useEffect } from 'react';
import StoryEditor from './components/StoryEditor';
import StoryRenderer from './components/StoryRenderer';

export default function App() {
  /* ---------------- Data ---------------- */
  // const [blocks, setBlocks] = useState([
  //   { id: 't1', type: 'title', size: 'h1', text: 'Tunnel Creek — Snow-Fall v2', align: 'center', color: '#000', bold: true, fontFamily: '' },
  //   { id: 'p1', type: 'paragraph', html: '<p>Paragraph 1: This is sample text.</p>', textAlign: 'justify', lineHeight: '1.75' },
  //   { id: 'img1', type: 'image', url: '', file: null, caption: 'Sample image (upload or paste URL)', align: 'center' },
  //   { id: 'p2', type: 'paragraph', html: '<p>Paragraph 2 continues the story.</p>', textAlign: 'justify', lineHeight: '1.75' },
  //   { id: 'gif1', type: 'gif', url: '', file: null, caption: 'Sample GIF', align: 'center' },
  //   { id: 'aud1', type: 'audio', url: '', file: null, caption: 'Sample Audio', align: 'center' },
  //   { id: 'scrollframes1', type: 'scrollframes', frames: [], height: 1500, preload: true }
  // ]);
   //Load from localStorage first, otherwise use default content
    const [blocks, setBlocks] = useState(() => {
    const saved = localStorage.getItem('storyBlocks');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        console.warn('Cannot parse saved storyBlocks');
      }
    }
    // fallback 
    return [
      { id: 't1', type: 'title', size: 'h1', text: 'Tunnel Creek — Snow-Fall v2', align: 'center', color: '#000', bold: true, fontFamily: '' },
      { id: 'p1', type: 'paragraph', html: '<p>Paragraph 1: This is sample text.</p>', textAlign: 'justify', lineHeight: '1.75' },
      { id: 'img1', type: 'image', url: '', file: null, caption: 'Sample image (upload or paste URL)', align: 'center' },
      { id: 'p2', type: 'paragraph', html: '<p>Paragraph 2 continues the story.</p>', textAlign: 'justify', lineHeight: '1.75' },
      { id: 'gif1', type: 'gif', url: '', file: null, caption: 'Sample GIF', align: 'center' },
      { id: 'aud1', type: 'audio', url: '', file: null, caption: 'Sample Audio', align: 'center' },
      { id: 'scrollframes1', type: 'scrollframes', frames: [], height: 1500, preload: true }
    ];
  });


  const [bgColor, setBgColor] = useState('#5679be');

   /*  Auto-save blocks to localStorage whenever they change */
  useEffect(() => {
    localStorage.setItem('storyBlocks', JSON.stringify(blocks));
  }, [blocks]);

   /* Only initialize default formatting if no saved data exists */
  useEffect(() => {
    const hasSaved = localStorage.getItem('storyBlocks');
    if (!hasSaved) {
      setBlocks(prev => prev.map(b => {
        if (b.type === 'title' && !b.color)
          return { ...b, color: '#000', bold: false, fontFamily: '', align: 'left' };
        if (b.type === 'paragraph' && !b.html)
          return { ...b, html: b.text ? `<p>${b.text}</p>` : '<p>New paragraph</p>', lineHeight: '1.75', textAlign: b.align || 'justify' };
        return b;
      }));
    }
  }, []);

  /* ---------------- Block Manipulation ---------------- */
  function addBlock(kind, size = null) {
    const id = kind + Date.now();
    const base = { id, type: kind };
    if (kind === 'title') {
      Object.assign(base, { size: size || 'h2', text: 'New Title', color: '#000', bold: false, fontFamily: '', align: 'left' });
    }
    if (kind === 'paragraph') {
      Object.assign(base, { html: '<p>New paragraph</p>', lineHeight: '1.75', textAlign: 'justify' });
    }
    if (['image', 'video', 'gif', 'audio'].includes(kind)) {
      Object.assign(base, { url: '', file: null, caption: '', align: 'center' });
    }
    if (kind === 'scrollframes') {
      const nextIndex = blocks.filter(b => b.type === 'scrollframes').length + 1;
      Object.assign(base, { frames: [], height: 1500, preload: true });
    }
    if (kind === 'image-mosaic') {
      Object.assign(base, { images: [], cols: { base: 2, lg: 3 }, gap: 'gap-4' });
    }
    setBlocks([...blocks, base]);
  }

  function updateBlock(index, patch, replaceAll = false) {
    if (replaceAll) {
      setBlocks(patch.blocks);
      return;
    }
    const copy = [...blocks];
    copy[index] = { ...copy[index], ...patch };
    setBlocks(copy);
  }

  function removeBlock(index) {
    const copy = [...blocks];
    copy.splice(index, 1);
    setBlocks(copy);
  }

  /* ---------------- Render ---------------- */
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* editor */}
      <div className="w-1/4 border-r border-gray-200 p-4 overflow-y-auto max-h-screen">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Editor</h2>
        <StoryEditor
          blocks={blocks}
          onUpdateBlock={updateBlock}
          onRemoveBlock={removeBlock}
        />
      </div>

      {/* preview */}
      <div className="flex-1 p-6 overflow-y-auto" style={{ backgroundColor: bgColor }}>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Preview</h2>
        <div className="max-w-3xl mx-auto">
          <StoryRenderer data={blocks} />
        </div>
      </div>

      {/* control broad */}
      <div className="w-1/4 border-l border-gray-200 p-4 overflow-y-auto max-h-screen">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">Controls</h2>

        {/* Background color */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Preview Background</label>
          <input
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            className="w-full h-12 p-1 rounded-lg border border-gray-300 cursor-pointer"
          />
        </div>

        {/* Add Block Buttons */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Add Content Blocks</h3>
          <div className="flex flex-wrap gap-2">
            {['h1','h2','h3','h4','h5','h6'].map(h => (
              <button
                key={h}
                onClick={() => addBlock('title', h)}
                className="px-3 py-1 bg-emerald-500 text-white rounded hover:bg-emerald-600 transition text-sm"
              >
                + {h.toUpperCase()}
              </button>
            ))}
            <button onClick={() => addBlock('paragraph')} className="px-3 py-1 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition text-sm">
              + Paragraph
            </button>
            <button onClick={() => addBlock('image')} className="px-3 py-1 bg-sky-500 text-white rounded hover:bg-sky-600 transition text-sm">
              + Image
            </button>
            <button onClick={() => addBlock('video')} className="px-3 py-1 bg-violet-500 text-white rounded hover:bg-violet-600 transition text-sm">
              + Video
            </button>
            <button onClick={() => addBlock('gif')} className="px-3 py-1 bg-pink-500 text-white rounded hover:bg-pink-600 transition text-sm">
              + GIF
            </button>
            <button onClick={() => addBlock('audio')} className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition text-sm">
              + Audio
            </button>
            <button onClick={() => addBlock('scrollframes')} className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition text-sm">
              + ScrollFrames
            </button>
            <button onClick={() => addBlock('image-mosaic')} className="px-3 py-1 bg-teal-500 text-white rounded hover:bg-teal-600 transition text-sm">
              + Image Mosaic
            </button>
          </div>
        </div>

        {/* Export JSON */}
        <div className="mb-6">
          <button
            onClick={() => {
              const blob = new Blob([JSON.stringify(blocks, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'story.json';
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="w-full px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
          >
            Export JSON
          </button>
        </div>
        {/* add LocalStorage button */}
        <div className="mb-6 space-y-2">
          <button
            onClick={() => {
              localStorage.setItem('storyBlocks', JSON.stringify(blocks));
              alert(' Saved successfully!');
            }}
            className="w-full px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition"
          >
            Save
          </button>

          <button
            onClick={() => {
              localStorage.removeItem('storyBlocks');
              setBlocks([]);
              alert(' Clear successfully!');
            }}
            className="w-full px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            Clear
          </button>
        </div>

        {/* Story Stats */}
        <div className="text-sm text-gray-700">
          <div>Total Blocks: {blocks.length}</div>
          <div>Paragraphs: {blocks.filter(b => b.type === 'paragraph').length}</div>
          <div>Media: {blocks.filter(b => ['image','video','gif','audio'].includes(b.type)).length}</div>
        </div>
      </div>
    </div>
  );
}
