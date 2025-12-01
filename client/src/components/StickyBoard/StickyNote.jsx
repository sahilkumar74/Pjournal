import { Rnd } from 'react-rnd';
import { ColorPicker } from 'react-colorful';
import { useState } from 'react';
import useFolderStore from '../../store/useFolderStore';

export default function StickyNote({ sticky }) {
  const { updateSticky } = useFolderStore();
  const [color, setColor] = useState(sticky.color || '#FEF3C7');
  const [showPicker, setShowPicker] = useState(false);

  return (
    <Rnd
      default={{ x: sticky.x || 0, y: sticky.y || 0, width: 200, height: 200 }}
      onDragStop={(e, d) => updateSticky(sticky.id, { x: d.x, y: d.y })}
      onResizeStop={(e, dir, ref, delta, pos) => {
        updateSticky(sticky.id, { width: ref.style.width, height: ref.style.height, ...pos });
      }}
      bounds="parent"
      enableResizing
      className="p-3 rounded-lg shadow-lg glass"
      style={{ backgroundColor: color }}
    >
      <textarea
        defaultValue={sticky.content}
        onBlur={(e) => updateSticky(sticky.id, { content: e.target.value })}
        className="w-full h-full bg-transparent resize-none outline-none"
      />
      <button
        onClick={() => setShowPicker(!showPicker)}
        className="absolute bottom-2 right-2 p-1 bg-white/50 rounded"
      >
        Palette
      </button>
      {showPicker && (
        <div className="absolute bottom-10 right-0 z-10">
          <ColorPicker color={color} onChange={(c) => {
            setColor(c);
            updateSticky(sticky.id, { color: c });
          }} />
        </div>
      )}
    </Rnd>
  );
}