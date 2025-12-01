// /client/src/store/useSyncQueue.js
import { create } from 'zustand';
import localforage from 'localforage';
import API from '../utils/api';

localforage.config({ name: 'yubnotes-sync' });

const useSyncQueue = create((set, get) => ({
  queue: [],
  syncing: false,

  addToQueue: async (action) => {
    const queue = [...get().queue, { ...action, timestamp: Date.now() }];
    await localforage.setItem('queue', queue);
    set({ queue });
    get().sync();
  },

  sync: async () => {
    if (get().syncing || !navigator.onLine) return;
    set({ syncing: true });
    const queue = await localforage.getItem('queue') || [];
    while (queue.length > 0) {
      const action = queue[0];
      try {
        await API[action.method](action.url, action.data);
        queue.shift();
      } catch (err) { break; }
    }
    await localforage.setItem('queue', queue);
    set({ queue, syncing: false });
  },
}));

export default useSyncQueue;