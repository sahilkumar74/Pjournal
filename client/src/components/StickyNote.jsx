// /client/src/components/StickyNote.jsx
import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Trash2, Palette } from 'lucide-react';
import { Rnd } from 'react-rnd'; // Resizable
import { ChromePicker } from 'react-color';
import useFolderStore from '../store/useFolderStore';
import toast from 'react-hot-toast';

export default function StickyNote({ sticky }) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(sticky.content || '');
  const [color, setColor] = useState(sticky.color || '#F4D03F');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [size, setSize] = useState({ width: 192, height: 192 }); // min-w-48 = 192px
  const textareaRef = useRef(null);
  const { updateSticky, deleteSticky } = useFolderStore();

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [isEditing]);

  const save = () => {
    updateSticky(sticky.id, { content, color });
    setIsEditing(false);
  };

  const handleResizeStop = (e, direction, ref, delta, position) => {
    setSize({ width: ref.style.width, height: ref.style.height });
    updateSticky(sticky.id, { size: { width: parseInt(ref.style.width), height: parseInt(ref.style.height) } }); // Save size if added to schema
  };

  const handleDragStop = (e, d) => {
    updateSticky(sticky.id, { position: { x: d.x, y: d.y } });
  };

  const handleColorChange = (newColor) => {
    setColor(newColor.hex);
    setShowColorPicker(false);
  };

  return (
    <Rnd
      size={{ width: size.width, height: size.height }}
      position={{ x: sticky.position?.x || 0, y: sticky.position?.y || 0 }}
      onDragStop={handleDragStop}
      onResizeStop={handleResizeStop}
      minWidth={192}
      minHeight={192}
      bounds="parent"
      className="absolute p-3 rounded-lg shadow-xl cursor-move select-none overflow-hidden glass" // Glass effect
      style={{ backgroundColor: color }}
    >
      {isEditing ? (
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), save())}
          className="w-full h-full bg-transparent resize-none outline-none font-medium text-gray-800"
        />
      ) : (
        <p className="font-medium text-gray-800 break-words h-full overflow-auto">{content || 'Click to edit...'}</p>
      )}
      <div className="absolute top-1 right-1 flex gap-1">
        <button
          onClick={(e) => { e.stopPropagation(); setShowColorPicker(!showColorPicker); }}
          className="p-1 rounded-full opacity-0 hover:opacity-100 transition bg-white/50 text-gray-800"
        >
          <Palette className="w-3 h-3" />
        </button>
        {showColorPicker && <ChromePicker color={color} onChange={handleColorChange} className="absolute right-0 z-10" />}
        <button
          onClick={(e) => { e.stopPropagation(); if (confirm('Delete?')) { deleteSticky(sticky.id); toast.success('Deleted'); } }}
          className="p-1 rounded-full opacity-0 hover:opacity-100 transition bg-red-500 text-white"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
    </Rnd>
  );
}