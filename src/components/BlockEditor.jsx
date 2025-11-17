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

        {/* Alignment */}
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

        {/* Font Family */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Font Family</label>
          <select
            value={block.fontFamily || 'serif'}
            onChange={(e) => onChange({ fontFamily: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-lg bg-white"
          >
            <option value="serif">Serif (Traditional)</option>
            <option value="sans-serif">Sans-serif (Modern)</option>
            <option value="monospace">Monospace (Code)</option>
            <option value="Arial, sans-serif">Arial</option>
            <option value="Georgia, serif">Georgia</option>
            <option value="'Times New Roman', serif">Times New Roman</option>
            <option value="Helvetica, sans-serif">Helvetica</option>
          </select>
        </div>

        {/* Font Size */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Font Size: {block.fontSize || 16}px
          </label>
          <input
            type="range"
            min="12"
            max="32"
            value={block.fontSize || 16}
            onChange={(e) => onChange({ fontSize: parseInt(e.target.value) })}
            className="w-full"
          />
        </div>

        {/* Text Color */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Text Color</label>
          <input
            type="color"
            value={block.color || '#000000'}
            onChange={(e) => onChange({ color: e.target.value })}
            className="w-full h-10 p-1 rounded-lg border border-gray-300 cursor-pointer"
          />
        </div>

        {/* Font Weight */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Font Weight</label>
          <select
            value={block.fontWeight || 'normal'}
            onChange={(e) => onChange({ fontWeight: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-lg bg-white"
          >
            {['normal','bold','100','200','300','400','500','600','700','800','900'].map(w => (
              <option key={w} value={w}>{w}</option>
            ))}
          </select>
        </div>

        {/* Decorations */}
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={block.underline || false}
              onChange={(e) => onChange({ underline: e.target.checked })}
              className="rounded border-gray-300"
            />
            <span className="text-sm font-medium text-gray-700">Underline</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={block.italic || false}
              onChange={(e) => onChange({ italic: e.target.checked })}
              className="rounded border-gray-300"
            />
            <span className="text-sm font-medium text-gray-700">Italic</span>
          </label>
        </div>

        {/* Text */}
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

  // Editor for image mosaic (multi-image gallery)
  // Editor for image mosaic (multi-image gallery with captions)
// Editor for image mosaic (multi-image gallery with per-image captions)
  if (block.type === 'image-mosaic') {
    const images = block.images || [];
    const captions = block.captions || [];

  // Handle multiple file uploads
    const handleMany = (files) => {
      const urls = files.map((f) => URL.createObjectURL(f));
      const newCaptions = [...captions];
      urls.forEach(() => newCaptions.push(''));
      onChange({ images: [...images, ...urls], captions: newCaptions });
    };

  // Remove a specific image and its caption
      const removeAt = (i) => {
      const nextImages = images.slice();
      const nextCaptions = captions.slice();
      nextImages.splice(i, 1);
      nextCaptions.splice(i, 1);
      onChange({ images: nextImages, captions: nextCaptions });
    };


    const updateCaption = (i, text) => {
      const next = [...captions];
      next[i] = text;
      onChange({ captions: next });
    };

    return (
      <div className="space-y-4">
        {/* Upload multiple images */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload images (local, multiple)
          </label>
          <FileUploader
            accept="image/*"
            multiple
            onSelectMany={handleMany}
            label="Select images"
          />
        </div>

        {/* Paste URLs manually */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Or paste URLs (comma-separated)
          </label>
          <input
            type="text"
            value=""
            onChange={(e) => {
              const list = e.target.value
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean);
              if (list.length) {
                const newCaptions = [...captions];
                list.forEach(() => newCaptions.push(''));
                onChange({
                  images: [...images, ...list],
                  captions: newCaptions,
                });
                e.target.value = '';
                }
              }}
            className="w-full p-3 border border-gray-300 rounded-lg bg-white"
            placeholder="https://example.com/a.jpg, https://example.com/b.jpg"
          />
        </div>

        {/* Thumbnails + caption inputs */}
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-700">Images & Captions</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {images.map((src, i) => (
              <div
                key={i}
                className="relative border border-gray-300 rounded-lg p-2 bg-gray-50"
              >
                <img
                  src={src}
                  alt={`thumb-${i}`}
                  className="w-full h-32 object-cover rounded mb-2"
                />
                <input
                  type="text"
                  value={captions[i] || ''}
                  onChange={(e) => updateCaption(i, e.target.value)}
                  placeholder={`Caption for image ${i + 1}`}
                  className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                />
                <button
                  onClick={() => removeAt(i)}
                  className="absolute top-1 right-1 bg-black/70 text-white text-xs px-2 py-0.5 rounded"
                >
                  remove
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Column count setting */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Max columns (up to 6)
            </label>
            <input
              type="number"
              min={1}
              value={block.cols?.base ?? 2}
              onChange={(e) =>
                onChange({
                  cols: {
                    ...(block.cols || {}),
                    base: parseInt(e.target.value, 10) || 1,
                  },
                })
              }
              className="w-full p-2 border border-gray-300 rounded-lg bg-white"
            />
          </div>
        </div>
      </div>
    );
  }

  // Editor for scroll-driven image sequence block
  if (block.type === 'scrollframes') {
    // update a single subframe
    const updateFrame = (i, patch) => {
      const updated = [...(block.frames || [])];
      updated[i] = { ...updated[i], ...patch };
      onChange({ frames: updated });
    };

    // Remove subframe
    const removeFrame = (i) => {
      const updated = [...(block.frames || [])];
      updated.splice(i, 1);
      onChange({ frames: updated });
    };

    // add a new frame
    const addFrame = () => {
      const updated = [...(block.frames || []), { image: '', text: '', file: null }];
      onChange({ frames: updated });
    };

    return (
      <div className="space-y-6">
        {/* Each Scroll Frame */}
        {(block.frames || []).map((frame, i) => (
          <div key={i} className="border border-gray-300 rounded-xl p-4 space-y-3 bg-gray-50">
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-700">Frame #{i + 1}</span>
              <button
                onClick={() => removeFrame(i)}
                className="px-2 py-1 bg-red-400 text-white rounded hover:bg-red-500 transition"
              >
                Delete
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Upload file (local)
              </label>
              <FileUploader accept="image/*" onSelect={(f) => {
                const url = URL.createObjectURL(f);
                updateFrame(i, { file: f, image: url });
              }}/>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Or paste URL
              </label>
              <input
                type="text"
                value={frame.image || ''}
                onChange={(e) => updateFrame(i, { image: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg bg-white"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Overlay Text
              </label>
              <textarea
                rows={2}
                value={frame.text || ''}
                onChange={(e) => updateFrame(i, { text: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg bg-white resize-vertical"
                placeholder="Enter overlay text..."
              />
            </div>
          </div>
        ))}

        <button
          onClick={addFrame}
          className="px-3 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition"
        >
          + Add Frame
        </button>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Scroll Height (px)
          </label>
          <input
            type="number"
            value={block.height || 1500}
            onChange={(e) => onChange({ height: parseInt(e.target.value, 10) })}
            className="w-full p-2 border border-gray-300 rounded-lg bg-white"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={block.preload ?? true}
            onChange={(e) => onChange({ preload: e.target.checked })}
          />
          <span>Preload images</span>
        </div>
      </div>
    );
  }
  // Editor for scrollframes2 — fixed 2 frames
  if (block.type === 'scrollframes2') {
    // update one frame
    const updateFrame = (i, patch) => {
      const updated = [...(block.frames || [])];
      updated[i] = { ...updated[i], ...patch };
      onChange({ frames: updated });
    };

    // Always ensure exactly 2 frames exist
    const frames = block.frames?.length === 2
      ? block.frames
      : [{ image: '', text: '', file: null }, { image: '', text: '', file: null }];

    return (
      <div className="space-y-6">
        {frames.map((frame, i) => (
          <div key={i} className="border border-gray-300 rounded-xl p-4 space-y-3 bg-gray-50">
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-700">
                Frame #{i + 1}
              </span>
            </div>

            {/* Upload local file */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Upload file (local)
              </label>
              <FileUploader
                accept="image/*"
                onSelect={(file) => {
                  const url = URL.createObjectURL(file);
                  updateFrame(i, { file, image: url });
                }}
              />
            </div>

            {/* Paste URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Or paste URL
              </label>
              <input
                type="text"
                value={frame.image || ''}
                onChange={(e) => updateFrame(i, { image: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg bg-white"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            {/* Overlay text */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Overlay Text
              </label>
              <textarea
                rows={2}
                value={frame.text || ''}
                onChange={(e) => updateFrame(i, { text: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg bg-white resize-vertical"
                placeholder="Enter overlay text..."
              />
            </div>
          </div>
        ))}

        {/* No add/delete buttons for ScrollFrames2 */}
        <div className="text-gray-500 text-sm italic">
          (ScrollFrames2 supports exactly two frames.)
        </div>

        {/* Preload toggle */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={block.preload ?? true}
            onChange={(e) => onChange({ preload: e.target.checked })}
          />
          <span>Preload images</span>
        </div>
      </div>
    );
  }

  return null;
}