// /client/src/components/Navbar.jsx
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { Plus, Calendar } from 'lucide-react';
import useFolderStore from '../store/useFolderStore';

export default function Navbar({ mode = 'home', onAddNote, onAddJournal }) {
  const { addSticky } = useFolderStore();

  if (mode === 'home') {
    return (
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg-secondary)] border-b glass" // Added glass
        style={{ borderColor: 'var(--border)', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
        transition={{ type: 'spring', stiffness: 120 }}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>YubNotes OS</h1>
          <div className="flex items-center gap-2">
            <motion.button 
              onClick={onAddNote} 
              className="px-3 py-1.5 text-sm rounded-lg bg-blue-600 text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >+ Note</motion.button>
            <motion.button 
              onClick={onAddJournal} 
              className="px-3 py-1.5 text-sm rounded-lg bg-green-600 text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >+ Journal</motion.button>
            <motion.button 
              onClick={addSticky} 
              className="px-3 py-1.5 text-sm rounded-lg bg-yellow-500 text-gray-800"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >+ Sticky</motion.button>
            <ThemeToggle />
          </div>
        </div>
      </motion.div>
    );
  }

  return null;
}