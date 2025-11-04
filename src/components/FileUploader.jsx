// src/components/FileUploader.jsx
import React from 'react';

// Reusable file upload component
export default function FileUploader({
  accept = '*',
  multiple = false,
  onSelect,
  onSelectMany,
  label = 'Select file'
}) {
  function handleChange(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (multiple && onSelectMany) {
      onSelectMany(files);
    } else if (!multiple && onSelect) {
      onSelect(files[0]);
    }
    e.target.value = '';
  }

  return (
    <div className="flex items-center gap-3">
      <label className="cursor-pointer px-3 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition text-gray-700">
        {multiple ? `${label}s` : label}
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
          className="hidden"
        />
      </label>
      <span className="text-sm text-gray-500">
        {multiple
          ? '(multiple local files via objectURL)'
          : '(local file preview via objectURL)'}
      </span>
    </div>
  );
}
