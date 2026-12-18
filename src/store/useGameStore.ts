import { create } from 'zustand';

interface GameStore {
  query: string;
  category: string;
  soundEnabled: boolean;
  setQuery: (query: string) => void;
  setCategory: (category: string) => void;
  resetFilters: () => void;
  toggleSound: () => void;
}

const SOUND_KEY = 'pixel-supply-sound';

function loadSoundPreference() {
  try {
    return localStorage.getItem(SOUND_KEY) !== 'off';
  } catch {
    return true;
  }
}

export const useGameStore = create<GameStore>((set) => ({
  query: '',
  category: '全部',
  soundEnabled: loadSoundPreference(),
  setQuery: (query) => set({ query }),
  setCategory: (category) => set({ category }),
  resetFilters: () => set({ query: '', category: '全部' }),
  toggleSound: () => set((state) => {
    const soundEnabled = !state.soundEnabled;
    try {
      localStorage.setItem(SOUND_KEY, soundEnabled ? 'on' : 'off');
    } catch {
      // 存储不可用时，音效偏好仍在当前会话生效。
    }
    return { soundEnabled };
  }),
}));
