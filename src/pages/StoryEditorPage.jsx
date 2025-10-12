// src/pages/StoryEditorPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import StoryEditor from '../components/StoryEditor';

// Page component for editing the story
export default function EditorPage({ blocks, setBlocks, bgColor, setBgColor }) {
  const navigate = useNavigate();

  // Add a new content block of specified type
  function addBlock(kind) {
    const id = kind + Date.now(); // Generate unique ID
    const base = { id, type: kind };
    
    // Set default properties based on block type
    if (kind === 'title') Object.assign(base, { size: 'h2', text: 'New Title' });
    if (kind === 'paragraph') Object.assign(base, { text: 'New paragraph text.' });
    if (['image', 'video', 'gif', 'audio'].includes(kind)) {
      Object.assign(base, { url: '', file: null, caption: '' });
    }
    
    // Add new block to state
    setBlocks([...blocks, base]);
  }

  // Update an existing block with new properties
  function updateBlock(index, patch) {
    const copy = [...blocks];
    copy[index] = { ...copy[index], ...patch };
    setBlocks(copy);
  }

  // Remove a block by index
  function removeBlock(index) {
    const copy = [...blocks]; 
    copy.splice(index, 1); 
    setBlocks(copy);
  }

  // Move a block up in the order
  function moveUp(index) { 
    if (index > 0) moveTo(index, index - 1); 
  }
  
  // Move a block down in the order
  function moveDown(index) { 
    if (index < blocks.length - 1) moveTo(index, index + 1); 
  }
  
  // Helper function to move a block to a new position
  function moveTo(index, newPos) {
    const copy = [...blocks];
    const [item] = copy.splice(index, 1);
    copy.splice(newPos, 0, item);
    setBlocks(copy);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-6">
      {/* Container with max width, centered on page */}
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">

        {/* Page title */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Story Editor</h1>
          <p className="text-gray-600">Create your interactive story with multimedia blocks</p>
        </div>

        {/* Control panel - centered */}
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-2xl flex flex-col items-center gap-6">
          <h2 className="text-2xl font-semibold text-gray-800 text-center">Controls</h2>

          {/* Background color selector */}
          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-2 text-center">Preview Background</label>
            <input 
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="w-full h-12 p-1 rounded-lg border border-gray-300 cursor-pointer"
            />
          </div>

          {/* Preview and Export buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <button 
              onClick={() => navigate('/preview')} 
              className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
            >
              Open Preview
            </button>
            <button 
              onClick={() => {
                // Export story data as JSON file
                const blob = new Blob([JSON.stringify(blocks, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; 
                a.download = 'story.json'; 
                a.click(); 
                URL.revokeObjectURL(url); // Clean up
              }}
              className="flex-1 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition font-medium"
            >
              Export JSON
            </button>
          </div>

          {/* Story statistics */}
          <div className="mt-6 pt-4 border-t border-gray-200 text-center">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Story Stats</h3>
            <div className="text-sm text-gray-600 flex justify-center gap-6 flex-wrap">
              <div>Total Blocks: {blocks.length}</div>
              <div>Paragraphs: {blocks.filter(b => b.type === 'paragraph').length}</div>
              <div>Media: {blocks.filter(b => ['image', 'video', 'gif', 'audio'].includes(b.type)).length}</div>
            </div>
          </div>
        </div>

        {/* Add content block buttons */}
        <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-3xl">
          <h2 className="text-xl font-semibold mb-4 text-center text-gray-800">Add Content Blocks</h2>
          <div className="flex flex-wrap gap-3 justify-center">
            <button onClick={() => addBlock('title')} className="px-4 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition font-medium">
              + Title
            </button>
            <button onClick={() => addBlock('paragraph')} className="px-4 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition font-medium">
              + Paragraph
            </button>
            <button onClick={() => addBlock('image')} className="px-4 py-3 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition font-medium">
              + Image
            </button>
            <button onClick={() => addBlock('video')} className="px-4 py-3 bg-violet-500 text-white rounded-lg hover:bg-violet-600 transition font-medium">
              + Video
            </button>
            <button onClick={() => addBlock('gif')} className="px-4 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition font-medium">
              + GIF
            </button>
            <button onClick={() => addBlock('audio')} className="px-4 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition font-medium">
              + Audio
            </button>
          </div>
        </div>

        {/* Block editor component */}
        <div className="w-full max-w-3xl">
          <StoryEditor 
            blocks={blocks} 
            setBlocks={setBlocks}
            onUpdateBlock={updateBlock}
            onRemoveBlock={removeBlock}
            onMoveUp={moveUp}
            onMoveDown={moveDown}
          />
        </div>

      </div>
    </div>
  );
}