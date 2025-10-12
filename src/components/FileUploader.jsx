// src/components/FileUploader.jsx
import React from 'react';

// Reusable file upload component
export default function FileUploader({ accept = '*', onSelect }) {
  // Handle file selection from user's device
  function handleChange(e) {
    const file = e.target.files && e.target.files[0];
    if (file) onSelect(file);
  }
  
  return (
    <div className="flex items-center gap-3">
      <label className="cursor-pointer px-3 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition text-gray-700">
        Select file
        {/* Hidden file input that triggers when label is clicked */}
        <input type="file" accept={accept} onChange={handleChange} className="hidden" />
      </label>
      <span className="text-sm text-gray-500">(local files preview via objectURL)</span>
    </div>
  );
}