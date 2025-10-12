// src/App.jsx
import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import EditorPage from './pages/StoryEditorPage';
import PreviewPage from './pages/PreviewPage';

// Main application component that manages global state
export default function App() {
  // Central story state management (could be replaced with CMS persistence)
  const [blocks, setBlocks] = useState([
    { id: 't1', type: 'title', size: 'h1', text: 'Tunnel Creek — Snow-Fall v2', align: 'center' },
    { id: 'p1', type: 'paragraph', text: 'First paragraph: This is example text.', align: 'justify' },
    { id: 'img1', type: 'image', url: '', file: null, caption: 'Example image (can upload or paste URL)', align: 'center' },
    { id: 'p2', type: 'paragraph', text: 'Second paragraph continues the narrative.', align: 'justify' },
    { id: 'gif1', type: 'gif', url: '', file: null, caption: 'Example GIF', align: 'center' },
    { id: 'aud1', type: 'audio', url: '', file: null, caption: 'Example audio', align: 'center' }
  ]);

  // State for managing background color
  const [bgColor, setBgColor] = useState('#5679beff');

  return (
    <div className="min-h-screen">
      {/* Navigation bar with links to editor and preview */}
      <nav className="bg-slate-800 p-3 flex gap-4">
        <Link to="/editor" className="px-3 py-1 bg-slate-700 rounded">Editor</Link>
        <Link to="/preview" className="px-3 py-1 bg-slate-700 rounded">Preview</Link>
        <div className="ml-auto text-sm text-slate-300">Snow-Fall Editor v2 — Prototype</div>
      </nav>

      {/* Route configuration for different pages */}
      <Routes>
        <Route path="/" element={<EditorPage blocks={blocks} setBlocks={setBlocks} bgColor={bgColor} setBgColor={setBgColor} />} />
        <Route path="/editor" element={<EditorPage blocks={blocks} setBlocks={setBlocks} bgColor={bgColor} setBgColor={setBgColor} />} />
        <Route path="/preview" element={<PreviewPage blocks={blocks} setBlocks={setBlocks} bgColor={bgColor} />} />
      </Routes>
    </div>
  );
}