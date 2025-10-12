// src/pages/PreviewPage.jsx
import React from 'react';
import StoryRenderer from '../components/StoryRenderer';
import { useNavigate } from 'react-router-dom';

// Page component for previewing the story
export default function PreviewPage({ blocks, bgColor }) {
  const navigate = useNavigate();

  return (
    <div style={{ backgroundColor: bgColor }} className="min-h-screen py-12">
      {/* Navigation bar */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-3 flex justify-between items-center">
          <button 
            onClick={() => navigate('/editor')} 
            className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition text-sm font-medium"
          >
            ← Back to Editor
          </button>
          <div className="text-sm text-gray-600">
            Preview Mode • {blocks.length} blocks
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-3xl mx-auto px-6">
        <StoryRenderer data={blocks} />
      </div>
    </div>
  );
}