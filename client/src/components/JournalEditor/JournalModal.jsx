// /client/src/components/JournalEditor/JournalModal.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Editor from './Editor';
import useFolderStore from '../../store/useFolderStore';
import toast from 'react-hot-toast';

export default function JournalModal({ journal, onClose }) {
  const { updateJournal } = useFolderStore();
  const [title, setTitle] = useState(journal.title);
  const [content, setContent] = useState(journal.content || '');

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (content !== journal.content || title !== journal.title) {
        updateJournal(journal.id, { title, content });
        toast.success('Journal saved');
        // Haptic feedback if supported
        if (navigator.vibrate) navigator.vibrate(50);
      }
    }, 1500);
    return () => clearTimeout(timeout);
  }, [title, content, journal, updateJournal]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 50, opacity: 0 }}
        transition={{ type: "spring", bounce: 0.4, duration: 0.5 }}
        className="bg-[var(--bg-secondary)] rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto glass" // Added glass
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Journal Title..."
            className="text-3xl font-bold w-full mb-4 bg-transparent outline-none border-b-2 border-transparent focus:border-blue-500 transition"
            style={{ color: 'var(--text-primary)' }}
          />
          <Editor content={content} onUpdate={setContent} onImageAdd={() => {}} onVoiceAdd={() => {}} />
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          X
        </button>
      </motion.div>
    </motion.div>
  );
}