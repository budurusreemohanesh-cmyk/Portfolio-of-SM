import { ReactNode } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './ThemeProvider';
import { LenisProvider } from './LenisProvider';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <LenisProvider>
          {children}
        </LenisProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}
