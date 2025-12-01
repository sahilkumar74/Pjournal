// /client/src/components/NoteEditor/NoteModal.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Editor from './Editor';
import useFolderStore from '../../store/useFolderStore';
import toast from 'react-hot-toast';

export default function NoteModal({ note, onClose }) {
  const { updateNote } = useFolderStore();
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content || '');

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (content !== note.content) {
        updateNote(note.id, { title, content });
        toast.success('Saved');
      }
    }, 1500);
    return () => clearTimeout(timeout);
  }, [title, content]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-[var(--bg-secondary)] rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="text-2xl font-bold w-full mb-4 bg-transparent outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <Editor content={content} onUpdate={setContent} />
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          X
        </button>
      </motion.div>
    </motion.div>
  );
}