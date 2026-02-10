import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserState {
  isAuthenticated: boolean;
  onboardingComplete: boolean;
  name: string;
  sunSign: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  isPremium: boolean;
  setOnboardingComplete: (complete: boolean) => void;
  setUser: (data: Partial<UserState>) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      onboardingComplete: false,
      name: '',
      sunSign: '',
      birthDate: '',
      birthTime: '',
      birthPlace: '',
      isPremium: false,
      setOnboardingComplete: (complete) => set({ onboardingComplete: complete }),
      setUser: (data) => set((state) => ({ ...state, ...data })),
      logout: () => set({ isAuthenticated: false, onboardingComplete: false, name: '', sunSign: '', birthDate: '', birthTime: '', birthPlace: '', isPremium: false }),
    }),
    {
      name: 'veya-user',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
