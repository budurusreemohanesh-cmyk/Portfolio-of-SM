import { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn('rounded-none bg-white border-4 border-black p-6 shadow-neo-md', className)}>
      {children}
    </div>
  );
}
