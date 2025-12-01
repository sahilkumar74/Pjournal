import { useState, useEffect } from 'react';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $getSelection, $isRangeSelection } from 'lexical';

export function FloatingToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  const [show, setShow] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection) && !selection.isCollapsed()) {
          const domRange = selection.getNodes()[0]?.getDOM();
          if (domRange) {
            const rect = domRange.getBoundingClientRect();
            setPosition({ top: rect.top - 40, left: rect.left });
            setShow(true);
          }
        } else {
          setShow(false);
        }
      });
    });
  }, [editor]);

  if (!show) return null;

  return (
    <div
      className="fixed z-50 bg-white rounded-lg shadow-lg p-1 flex gap-1 glass"
      style={{ top: position.top, left: position.left }}
    >
      <button className="p-2 hover:bg-gray-200 rounded"><strong>B</strong></button>
      <button className="p-2 hover:bg-gray-200 rounded"><em>I</em></button>
      <button className="p-2 hover:bg-gray-200 rounded"><u>U</u></button>
      <button className="p-2 hover:bg-gray-200 rounded">Link</button>
    </div>
  );
}