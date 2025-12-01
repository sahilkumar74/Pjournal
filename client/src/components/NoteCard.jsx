// /client/src/components/NoteCard.jsx
import { motion } from 'framer-motion';
import { Info, GripVertical, Trash2, Tag } from 'lucide-react';
import { useState } from 'react';
import LogsModal from './LogsModal';
import useFolderStore from '../store/useFolderStore';
import toast from 'react-hot-toast';

export default function NoteCard({ note, onOpen }) {
  const [showLogs, setShowLogs] = useState(false);
  const { deleteNote } = useFolderStore();

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Delete this note permanently?')) {
      deleteNote(note.id);
      toast.success('Note deleted');
    }
  };

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="card group relative cursor-grab active:cursor-grabbing overflow-hidden glass" // Glass effect
        onClick={() => onOpen(note)}
      >
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg flex-1 pr-6 line-clamp-1">
            {note.title}
          </h3>
          <GripVertical className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transition" />
        </div>

        <div className="relative h-12 overflow-hidden">
          <p className="text-sm line-clamp-2 blur-hover transition-all duration-300">
            {note.content.replace(/<[^>]*>/g, '').trim() || 'No content...'}
          </p>
        </div>

        {/* Tags */}
        {note.tags?.length > 0 && (
          <div className="flex gap-1 mt-2">
            {note.tags.map((tag, i) => (
              <span key={i} className="text-xs bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded-full">
                <Tag className="w-3 h-3 inline mr-1" /> {tag}
              </span>
            ))}
          </div>
        )}

        <button
          onClick={(e) => { e.stopPropagation(); setShowLogs(true); }}
          className="absolute top-2 right-10 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          <Info className="w-4 h-4" />
        </button>

        <button
          onClick={handleDelete}
          className="absolute top-2 right-2 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition hover:bg-red-100 dark:hover:bg-red-900"
        >
          <Trash2 className="w-4 h-4 text-red-500" />
        </button>
      </motion.div>

      {showLogs && <LogsModal note={note} onClose={() => setShowLogs(false)} />}
    </>
  );
}