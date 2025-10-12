// src/components/StoryEditor.jsx (updated version)
import React from 'react';
import BlockEditor from './BlockEditor';
import { FaArrowUp, FaArrowDown, FaTrash } from 'react-icons/fa';

// Component for editing story blocks with reordering and deletion capabilities
export default function StoryEditor({ 
  blocks, 
  onUpdateBlock, 
  onRemoveBlock, 
  onMoveUp, 
  onMoveDown 
}) {
  
  // Default implementation for updating blocks if not provided
  const updateBlock = onUpdateBlock || function(index, patch) {
    const copy = [...blocks];
    copy[index] = { ...copy[index], ...patch };
    // Cannot update without setBlocks from parent component
  };

  // Default implementation for removing blocks if not provided
  const removeBlock = onRemoveBlock || function(index) {
    const copy = [...blocks]; 
    copy.splice(index, 1); 
    // Cannot update without setBlocks from parent component
  };

  // Default implementation for moving blocks up if not provided
  const moveUp = onMoveUp || function(index) { 
    if (index > 0) moveTo(index, index - 1); 
  };
  
  // Default implementation for moving blocks down if not provided
  const moveDown = onMoveDown || function(index) { 
    if (index < blocks.length - 1) moveTo(index, index + 1); 
  };
  
  // Helper function to move a block to a new position
  const moveTo = function(index, newPos) {
    const copy = [...blocks];
    const [item] = copy.splice(index, 1);
    copy.splice(newPos, 0, item);
    // Cannot update without setBlocks from parent component
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      {/* Render blocks */}
      <div className="flex flex-col items-center w-full max-w-4xl space-y-6">
        {blocks.map((block, index) => (
          <div key={block.id} className="bg-white border border-gray-300 rounded-2xl p-6 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-200 w-full">
            <div className="flex justify-between items-start mb-3">
              <div className="font-medium text-gray-800">{block.type.toUpperCase()} — id: {block.id}</div>
              <div className="flex gap-2 items-center">
                <button onClick={() => moveUp(index)} className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"><FaArrowUp /></button>
                <button onClick={() => moveDown(index)} className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"><FaArrowDown /></button>
                <button onClick={() => removeBlock(index)} className="p-2 bg-red-400 rounded-full hover:bg-red-500 transition text-white"><FaTrash /></button>
              </div>
            </div>
            <BlockEditor block={block} onChange={patch => updateBlock(index, patch)} />
          </div>
        ))}
        
        {/* Empty state when there are no blocks */}
        {blocks.length === 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-gray-400 mb-4 text-xl">No content blocks yet</div>
            <div className="text-gray-500">Use the buttons above to add your first content block</div>
          </div>
        )}
      </div>
    </div>
  );
}