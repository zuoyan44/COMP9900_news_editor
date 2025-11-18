// src/mainEditor.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import EditorApp from './EditorApp';
import './index.css';

// Render the EditorApp into #root
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <EditorApp />
  </React.StrictMode>
);
