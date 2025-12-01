// /client/src/components/LogsModal.jsx
import { motion } from 'framer-motion';
import { X, Clock, Edit3 } from 'lucide-react';
import dayjs from 'dayjs';

export default function LogsModal({ note, onClose }) {
  if (!note?.logs?.length) {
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
          className="bg-[var(--bg-secondary)] rounded-xl p-6 max-w-md w-full glass" // Added glass
          onClick={e => e.stopPropagation()}
          transition={{ type: 'spring', bounce: 0.4 }}
        >
          <p className="text-center" style={{ color: 'var(--text-secondary)' }}>No edit history yet.</p>
          <button onClick={onClose} className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Close</button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-[var(--bg-secondary)] rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto glass" // Added glass
        onClick={e => e.stopPropagation()}
        transition={{ type: 'spring', bounce: 0.4, duration: 0.5 }}
      >
        <div className="sticky top-0 bg-[var(--bg-secondary)] border-b p-4 flex justify-between items-center" style={{ borderColor: 'var(--border)' }}>
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Edit History</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-4 space-y-3">
          {note.logs.map((log, i) => (
            <motion.div 
              key={i} 
              className="flex gap-3 p-3 rounded-lg bg-[var(--bg-primary)] border" 
              style={{ borderColor: 'var(--border)' }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex-shrink-0">
                {log.change.includes('created') ? <Edit3 className="w-5 h-5 text-green-500" /> : <Clock className="w-5 h-5 text-blue-500" />}
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>{log.change}</p>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {dayjs(log.timestamp).format('MMM D, YYYY • h:mm A')}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}