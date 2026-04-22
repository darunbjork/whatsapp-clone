import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserState {
  name: string;
  status: string;
  avatar: string;
  updateProfile: (updates: Partial<{ name: string; status: string; avatar: string }>) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      name: 'Your Name',
      status: 'Available',
      avatar: 'https://i.pravatar.cc/150?u=me',
      updateProfile: (updates) => set((state) => ({ ...state, ...updates })),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);