import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ARCHIVE, HOBBIES, JOURNEY, MARQUEE, RELICS, TOOLKIT } from './content';

/** Editable site content. The admin writes here; edits live in this browser until exported into content.ts. */
export const DEFAULTS = { relics: RELICS, archive: ARCHIVE, journey: JOURNEY, toolkit: TOOLKIT, hobbies: HOBBIES, marquee: MARQUEE };
export type Content = typeof DEFAULTS;

type Store = Content & {
  set: <K extends keyof Content>(key: K, value: Content[K]) => void;
  load: (data: Partial<Content>) => void;
  reset: () => void;
};

export const useContent = create<Store>()(
  persist(
    (set) => ({
      ...DEFAULTS,
      set: (key, value) => set({ [key]: value } as Partial<Content>),
      load: (data) => set(data),
      reset: () => set(DEFAULTS),
    }),
    { name: 'story_content_v1' },
  ),
);
