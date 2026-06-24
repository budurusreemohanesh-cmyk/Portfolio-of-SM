import { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface GradientTextProps {
  children: ReactNode;
  from?: string;
  to?: string;
  className?: string;
}

export function GradientText({ children, from: _from, to: _to, className }: GradientTextProps) {
  return (
    <span className={cn('text-stroke-black', className)}>
      {children}
    </span>
  );
}
