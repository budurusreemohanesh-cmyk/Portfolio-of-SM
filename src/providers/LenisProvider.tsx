import { createContext, useContext, ReactNode } from 'react';
import Lenis from 'lenis';
import { useLenis } from '../hooks/useLenis';

interface LenisContextType {
  lenis: Lenis | null;
}

const LenisContext = createContext<LenisContextType>({ lenis: null });

export const useLenisContext = () => useContext(LenisContext);

export function LenisProvider({ children }: { children: ReactNode }) {
  const lenis = useLenis();

  return (
    <LenisContext.Provider value={{ lenis }}>
      {children}
    </LenisContext.Provider>
  );
}
