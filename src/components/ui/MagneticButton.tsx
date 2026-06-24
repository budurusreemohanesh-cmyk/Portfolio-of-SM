import { ReactNode, useRef } from 'react';
import { cn } from '@/utils/cn';
import { useMagneticEffect } from '@/hooks/useMagneticEffect';

interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function MagneticButton({ children, strength = 30, className }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  useMagneticEffect(ref, strength);

  return (
    <div ref={ref} className={cn('inline-block', className)}>
      {children}
    </div>
  );
}
