// /client/src/store/useFolderStore.js
import { create } from 'zustand';
import API from '../utils/api';
import localforage from 'localforage';

localforage.config({ name: 'yubnotes' });

const useFolderStore = create((set, get) => ({
  folder: null,
  notes: [], journals: [], stickyNotes: [],
  loading: true, error: null,
  pendingSync: [],

  fetchToday: async () => {
    set({ loading: true });
    try {
      const res = await API.get('/folders/today');
      const data = res.data;
      set({
        folder: data,
        notes: data.notes || [],
        journals: data.journals || [],
        stickyNotes: data.stickyNotes || [],
        loading: false
      });
      await localforage.setItem('todayFolder', data);
    } catch (err) {
      const cached = await localforage.getItem('todayFolder');
      if (cached) {
        set({ folder: cached, notes: cached.notes || [], journals: cached.journals || [], stickyNotes: cached.stickyNotes || [], loading: false });
      } else {
        set({ error: err.message, loading: false });
      }
    }
  },

  addNote: async (title = 'New Note') => {
    const res = await API.post('/folders/note', { title });
    set(state => ({ notes: [...state.notes, res.data] }));
  },

  addJournal: async (title = 'New Journal') => {
    const res = await API.post('/folders/journal', { title });
    set(state => ({ journals: [...state.journals, res.data] }));
  },

  updateNote: async (id, updates) => {
    await API.patch(`/folders/note/${id}`, updates);
    set(state => ({
      notes: state.notes.map(n => n.id === id ? { ...n, ...updates } : n)
    }));
  },

  updateJournal: async (id, updates) => {
    await API.patch(`/folders/journal/${id}`, updates);
    set(state => ({
      journals: state.journals.map(j => j.id === id ? { ...j, ...updates } : j)
    }));
  },

  updateSticky: async (id, updates) => {
    await API.patch(`/folders/sticky/${id}`, updates);
    set(state => ({
      stickyNotes: state.stickyNotes.map(s => s.id === id ? { ...s, ...updates } : s)
    }));
  },

  deleteNote: async (id) => {
    await API.delete(`/folders/note/${id}`);
    set(state => ({ notes: state.notes.filter(n => n.id !== id) }));
  },

  deleteJournal: async (id) => {
    await API.delete(`/folders/journal/${id}`);
    set(state => ({ journals: state.journals.filter(j => j.id !== id) }));
  },

  deleteSticky: async (id) => {
    await API.delete(`/folders/sticky/${id}`);
    set(state => ({ stickyNotes: state.stickyNotes.filter(s => s.id !== id) }));
  },

  addSticky: async () => {
    const res = await API.post('/folders/sticky');
    set(state => ({ stickyNotes: [...state.stickyNotes, res.data] }));
  },
}));

export default useFolderStore;