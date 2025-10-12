// src/components/BlockEditor.jsx
import React from 'react';
import FileUploader from './FileUploader';

// Component for editing individual block properties
export default function BlockEditor({ block, onChange }) {
  // Handle file upload for media blocks
  function handleFile(file) {
    const objUrl = URL.createObjectURL(file);
    onChange({ file, url: objUrl });
  }

  // Editor for title blocks with alignment options
  if (block.type === 'title') {
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
          <select 
            value={block.size} 
            onChange={(e) => onChange({ size: e.target.value })} 
            className="w-full p-2 border border-gray-300 rounded-lg bg-white"
          >
            <option value="h1">H1</option>
            <option value="h2">H2</option>
            <option value="h3">H3</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Alignment</label>
          <select
            value={block.align || 'center'}
            onChange={(e) => onChange({ align: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-lg bg-white"
          >
            <option value="center">Center</option>
            <option value="left">Left</option>
            <option value="right">Right</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title text</label>
          <input 
            type="text" 
            value={block.text || ''} 
            onChange={(e) => onChange({ text: e.target.value })} 
            className="w-full p-3 border border-gray-300 rounded-lg bg-white" 
            placeholder="Enter title..."
          />
        </div>
      </div>
    );
  }

  // Editor for paragraph blocks with alignment options
  if (block.type === 'paragraph') {
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Alignment</label>
          <select
            value={block.align || 'justify'}
            onChange={(e) => onChange({ align: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-lg bg-white"
          >
            <option value="justify">Justify (NYTimes style)</option>
            <option value="center">Center</option>
            <option value="left">Left</option>
            <option value="right">Right</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Paragraph Text</label>
          <textarea 
            rows={6} 
            value={block.text || ''} 
            onChange={(e) => onChange({ text: e.target.value })} 
            className="w-full p-3 border border-gray-300 rounded-lg bg-white resize-vertical" 
            placeholder="Enter paragraph text..."
          />
        </div>
      </div>
    );
  }

  // Editor for media blocks (image/video/GIF/audio) with alignment options
  if (['image', 'video', 'gif', 'audio'].includes(block.type)) {
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload file (local)
          </label>
          <FileUploader 
            accept={
              block.type === 'image' ? 'image/*' :
              block.type === 'gif' ? 'image/gif' :
              block.type === 'audio' ? 'audio/*' : 'video/*'
            } 
            onSelect={(f) => handleFile(f)} 
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Or paste URL</label>
          <input 
            type="text" 
            value={block.url || ''} 
            onChange={(e) => onChange({ url: e.target.value })} 
            className="w-full p-3 border border-gray-300 rounded-lg bg-white" 
            placeholder="https://..." 
          />
        </div>
        
        {/* Alignment option for all media types */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Alignment</label>
          <select
            value={block.align || 'center'}
            onChange={(e) => onChange({ align: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-lg bg-white"
          >
            <option value="center">Center (Full Width)</option>
            <option value="left">Left (Float with text wrap)</option>
            <option value="right">Right (Float with text wrap)</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Caption</label>
          <input 
            type="text" 
            value={block.caption || ''} 
            onChange={(e) => onChange({ caption: e.target.value })} 
            className="w-full p-3 border border-gray-300 rounded-lg bg-white" 
            placeholder="Enter caption..."
          />
        </div>
      </div>
    );
  }

  return null;
}