import { create } from 'zustand';
import type { Song } from '../types';

interface PlayerStore {
  currentSong: Song | null;
  queue: Song[];
  isPlaying: boolean;
  volume: number;
  progress: number;
  duration: number;
  isShuffle: boolean;
  isRepeat: boolean;
  originalQueue: Song[]; 
  likedSongs: Set<number>;
  setCurrentSong: (song: Song) => void;
  setQueue: (songs: Song[]) => void;
  addToQueue: (song: Song) => void;
  playNext: () => void;
  playPrevious: () => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setVolume: (volume: number) => void;
  setProgress: (progress: number) => void;
  setDuration: (duration: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  fetchLikedSongs: () => Promise<void>;
  toggleLike: (songId: number) => Promise<void>;
}

import api from '../services/api';

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  currentSong: null,
  queue: [],
  originalQueue: [],
  isPlaying: false,
  volume: 1,
  progress: 0,
  duration: 0,
  isShuffle: false,
  isRepeat: false,
  likedSongs: new Set(),
  setCurrentSong: (song) => set({ currentSong: song, isPlaying: true }),
  setQueue: (songs) => {
    const { isShuffle } = get();
    if (isShuffle) {
      const shuffled = [...songs].sort(() => Math.random() - 0.5);
      set({ queue: shuffled, originalQueue: songs });
    } else {
      set({ queue: songs, originalQueue: songs });
    }
  },
  addToQueue: (song) => set((state) => {
    const newQueue = [...state.queue, song];
    const newOriginalQueue = [...state.originalQueue, song];
    return { queue: newQueue, originalQueue: newOriginalQueue };
  }),
  playNext: () => {
    const { currentSong, queue, isRepeat } = get();
    if (!currentSong || queue.length === 0) return;
    const currentIndex = queue.findIndex(s => s.id === currentSong.id);
    if (currentIndex !== -1 && currentIndex < queue.length - 1) {
      set({ currentSong: queue[currentIndex + 1], isPlaying: true });
    } else if (isRepeat && queue.length > 0) {
      set({ currentSong: queue[0], isPlaying: true });
    }
  },
  playPrevious: () => {
    const { currentSong, queue } = get();
    if (!currentSong || queue.length === 0) return;
    const currentIndex = queue.findIndex(s => s.id === currentSong.id);
    if (currentIndex > 0) {
      set({ currentSong: queue[currentIndex - 1], isPlaying: true });
    }
  },
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setVolume: (volume) => set({ volume }),
  setProgress: (progress) => set({ progress }),
  setDuration: (duration) => set({ duration }),
  toggleShuffle: () => set((state) => {
    if (!state.isShuffle) {
      const shuffled = [...state.queue].sort(() => Math.random() - 0.5);
      if (state.currentSong) {
        const index = shuffled.findIndex(s => s.id === state.currentSong!.id);
        if (index > -1) {
          shuffled.splice(index, 1);
          shuffled.unshift(state.currentSong);
        }
      }
      return { isShuffle: true, queue: shuffled };
    } else {
      return { isShuffle: false, queue: state.originalQueue };
    }
  }),
  toggleRepeat: () => set((state) => ({ isRepeat: !state.isRepeat })),
  fetchLikedSongs: async () => {
    if (!localStorage.getItem('token')) return;
    try {
      const res = await api.get('/songs/liked');
      const ids = new Set<number>(res.data.map((s: Song) => s.id));
      set({ likedSongs: ids });
    } catch (e) {
      console.error("Failed to fetch liked songs", e);
    }
  },
  toggleLike: async (songId) => {
    if (!localStorage.getItem('token')) return;
    const { likedSongs } = get();
    const isLiked = likedSongs.has(songId);
    
    // Optimistic update
    const newLiked = new Set(likedSongs);
    if (isLiked) {
      newLiked.delete(songId);
    } else {
      newLiked.add(songId);
    }
    set({ likedSongs: newLiked });

    try {
      if (isLiked) {
        await api.delete(`/songs/${songId}/like`);
      } else {
        await api.post(`/songs/${songId}/like`);
      }
    } catch (e) {
      // Revert if failed
      set({ likedSongs });
      console.error("Failed to toggle like", e);
    }
  }
}));
