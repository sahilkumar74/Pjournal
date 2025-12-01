// /client/src/hooks/useKeyboardShortcuts.js
import { useEffect } from 'react';

export default function useKeyboardShortcuts({ 
  onNewNote, 
  onNewJournal, 
  onSearch, 
  onToggleDark 
}) {
  useEffect(() => {
    const handleKeyPress = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault();
        onNewNote();
      }

      if ((e.metaKey || e.ctrlKey) && e.key === 'j') {
        e.preventDefault();
        onNewJournal();
      }

      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onSearch();
      }

      if ((e.metaKey || e.ctrlKey) && e.key === 'd') {
        e.preventDefault();
        onToggleDark();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onNewNote, onNewJournal, onSearch, onToggleDark]);
}