import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Browser-only admin lock (same model as the old SREE-OS admin): password + authenticator app.
 * No password ships in the code — it's chosen on first visit and only a salted hash is kept.
 * ponytail: client-side lock; it guards this browser's saved edits, not a server. Move to real auth (e.g. Supabase) if edits ever go live for everyone.
 */
type Auth = { salt: string; hash: string; totpSecret: string; save: (a: { salt: string; hash: string; totpSecret: string }) => void; clear: () => void };

export const useAuth = create<Auth>()(
  persist(
    (set) => ({
      salt: '', hash: '', totpSecret: '',
      save: (a) => set(a),
      clear: () => set({ salt: '', hash: '', totpSecret: '' }),
    }),
    { name: 'story_admin_auth_v1', partialize: ({ salt, hash, totpSecret }) => ({ salt, hash, totpSecret }) },
  ),
);

export async function hashPassword(password: string, salt: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}:${password}`));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const newSalt = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');

const SESSION = 'story_admin_session';
export const session = {
  get: () => sessionStorage.getItem(SESSION) === '1',
  start: () => sessionStorage.setItem(SESSION, '1'),
  end: () => sessionStorage.removeItem(SESSION),
};
