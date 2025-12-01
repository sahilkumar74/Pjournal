// /client/src/App.jsx
import { useEffect, useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import NoteCard from './components/NoteCard';
import StickyNote from './components/StickyNote';
import useFolderStore from './store/useFolderStore';
import { Loader2, Calendar } from 'lucide-react';
import dayjs from 'dayjs';
import toast, { Toaster } from 'react-hot-toast';
import useKeyboardShortcuts from './hooks/useKeyboardShortcuts';

// Lazy load modals
const NoteModal = lazy(() => import('./components/NoteEditor/NoteModal'));
const JournalModal = lazy(() => import('./components/JournalEditor/JournalModal'));

export default function App() {
  const {
    folder, notes, journals, stickyNotes,
    loading, error, fetchToday,
    addNote, addJournal
  } = useFolderStore();

  const [selectedNote, setSelectedNote] = useState(null);
  const [selectedJournal, setSelectedJournal] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const [darkMode, setDarkMode] = useState(false); // For toggle

  useEffect(() => {
    fetchToday();
  }, [fetchToday]);

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onNewNote: addNote,
    onNewJournal: addJournal,
    onSearch: () => setShowSearch(true),
    onToggleDark: () => {
      setDarkMode(!darkMode);
      document.documentElement.classList.toggle('dark', !darkMode);
      localStorage.setItem('darkMode', (!darkMode).toString());
    }
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-500 text-lg">Error: {error}</p>
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Navbar onAddNote={addNote} onAddJournal={addJournal} />

      <main className="container-max pt-20 pb-12">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center sm:text-left"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-2">Today</h1>
          <p className="text-lg opacity-80 flex items-center gap-2 justify-center sm:justify-start">
            <Calendar className="w-5 h-5" />
            {dayjs().format('dddd, MMMM D, YYYY')}
          </p>
        </motion.header>

        {/* Grid Layout - Updated to masonry for better flow */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Notes */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold mb-3 flex items-center gap-2">
              Notes
            </h2>
            <div className="space-y-4">
              {notes.length === 0 ? (
                <p className="text-center py-8 opacity-60">No notes yet. Create one!</p>
              ) : (
                notes.map((note, i) => (
                  <motion.div
                    key={note.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NoteCard note={note} onOpen={setSelectedNote} />
                  </motion.div>
                ))
              )}
            </div>
          </section>

          {/* Journals */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold mb-3 flex items-center gap-2">
              Journals
            </h2>
            <div className="space-y-4">
              {journals.length === 0 ? (
                <p className="text-center py-8 opacity-60">No journals yet.</p>
              ) : (
                journals.map((j, i) => (
                  <motion.div
                    key={j.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedJournal(j)}
                    className="card cursor-pointer glass" // Added glass effect
                  >
                    <h3 className="font-semibold text-lg mb-1">{j.title}</h3>
                    <p className="text-sm line-clamp-2 blur-hover opacity-80">
                      {j.content.replace(/<[^>]*>/g, '') || 'No content...'}
                    </p>
                  </motion.div>
                ))
              )}
            </div>
          </section>

          {/* Sticky Board - Updated with scrollable */}
          <section className="relative h-96 lg:h-auto min-h-96 border-2 border-dashed rounded-xl overflow-auto sticky-shadow glass">
            <div className="absolute inset-0 p-4">
              {stickyNotes.map(sticky => (
                <StickyNote key={sticky.id} sticky={sticky} />
              ))}
              {stickyNotes.length === 0 && (
                <p className="text-center mt-20 opacity-60">Drag stickies here</p>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Lazy Modals */}
      <Suspense fallback={<div className="fixed inset-0 bg-black/50 flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin" /></div>}>
        {selectedNote && <NoteModal note={selectedNote} onClose={() => setSelectedNote(null)} />}
        {selectedJournal && <JournalModal journal={selectedJournal} onClose={() => setSelectedJournal(null)} />}
      </Suspense>

      {/* Placeholder for Search Modal */}
      {showSearch && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg">
            <p>Search Feature (Implement with /search API)</p>
            <button onClick={() => setShowSearch(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}