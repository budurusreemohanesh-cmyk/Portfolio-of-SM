import { create } from 'zustand';

export type CursorVariant = 'default' | 'hover' | 'button' | 'text' | 'click';

interface CursorState {
  variant: CursorVariant;
  buttonText: string;
  setVariant: (variant: CursorVariant, text?: string) => void;
}

export const useCursorStore = create<CursorState>((set) => ({
  variant: 'default',
  buttonText: '',
  setVariant: (variant, text = '') => set({ variant, buttonText: text }),
}));
