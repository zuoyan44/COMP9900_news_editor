// src/mainEmbed.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import EmbedApp from './EmbedApp';
import './index.css';

// 可通过 window.initialData 在外部传入 blocks
const initialData = window.initialData || [];
const initialBgColor = window.initialBgColor || '#ffffff';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <EmbedApp initialData={initialData} initialBgColor={initialBgColor} />
  </React.StrictMode>
);
