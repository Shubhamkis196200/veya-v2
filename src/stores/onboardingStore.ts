import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface OnboardingState {
  name: string;
  birthDate: Date | null;
  birthTime: string;
  birthPlace: string;
  interests: string[];
  currentStep: number;
  completed: boolean;
  setName: (name: string) => void;
  setBirthDate: (date: Date) => void;
  setBirthTime: (time: string) => void;
  setBirthPlace: (place: string) => void;
  setInterests: (interests: string[]) => void;
  setCurrentStep: (step: number) => void;
  setCompleted: (completed: boolean) => void;
  reset: () => void;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      name: '',
      birthDate: null,
      birthTime: '',
      birthPlace: '',
      interests: [],
      currentStep: 0,
      completed: false,
      setName: (name) => set({ name }),
      setBirthDate: (date) => set({ birthDate: date }),
      setBirthTime: (time) => set({ birthTime: time }),
      setBirthPlace: (place) => set({ birthPlace: place }),
      setInterests: (interests) => set({ interests }),
      setCurrentStep: (step) => set({ currentStep: step }),
      setCompleted: (completed) => set({ completed }),
      reset: () => set({ name: '', birthDate: null, birthTime: '', birthPlace: '', interests: [], currentStep: 0, completed: false }),
    }),
    {
      name: 'veya-onboarding',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
