import { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = false }: GlassCardProps) {
  return (
    <div className={cn('rounded-none bg-white border-4 border-black p-6 shadow-neo-md', hover && 'transition-transform duration-100 hover:-translate-y-1 hover:shadow-neo-lg', className)}>
      {children}
    </div>
  );
}
