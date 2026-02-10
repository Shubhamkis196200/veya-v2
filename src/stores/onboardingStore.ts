import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface OnboardingState {
  name: string;
  birthDate: Date | null;
  birthTime: string;
  birthTimeUnknown: boolean;
  birthPlace: string;
  interests: string[];
  purposes: string[];
  purposeDetail: string;
  currentStep: number;
  completed: boolean;
  setName: (name: string) => void;
  setBirthDate: (date: Date) => void;
  setBirthTime: (time: string) => void;
  setBirthTimeUnknown: (unknown: boolean) => void;
  setBirthPlace: (place: string) => void;
  setInterests: (interests: string[]) => void;
  setPurposes: (purposes: string[]) => void;
  setPurposeDetail: (detail: string) => void;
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
      birthTimeUnknown: false,
      birthPlace: '',
      interests: [],
      purposes: [],
      purposeDetail: '',
      currentStep: 0,
      completed: false,
      setName: (name) => set({ name }),
      setBirthDate: (date) => set({ birthDate: date }),
      setBirthTime: (time) => set({ birthTime: time }),
      setBirthTimeUnknown: (unknown) => set({ birthTimeUnknown: unknown }),
      setBirthPlace: (place) => set({ birthPlace: place }),
      setInterests: (interests) => set({ interests }),
      setPurposes: (purposes) => set({ purposes }),
      setPurposeDetail: (detail) => set({ purposeDetail: detail }),
      setCurrentStep: (step) => set({ currentStep: step }),
      setCompleted: (completed) => set({ completed }),
      reset: () => set({
        name: '', birthDate: null, birthTime: '', birthTimeUnknown: false,
        birthPlace: '', interests: [], purposes: [], purposeDetail: '',
        currentStep: 0, completed: false,
      }),
    }),
    {
      name: 'veya-onboarding',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
