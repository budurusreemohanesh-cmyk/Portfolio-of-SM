import { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SectionLabelProps {
  children: ReactNode;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <h3 className={cn('inline-block bg-neo-secondary text-black border-4 border-black px-4 py-2 uppercase tracking-widest text-sm font-black shadow-neo-sm', className)}>
      {children}
    </h3>
  );
}
