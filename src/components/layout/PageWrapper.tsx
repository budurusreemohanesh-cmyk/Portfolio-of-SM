import { ReactNode } from 'react';

export function PageWrapper({ children }: { children: ReactNode }) {
  return <main className="min-h-screen">{children}</main>;
}
