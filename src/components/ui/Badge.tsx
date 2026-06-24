import { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'outline' | 'accent';
  pulse?: boolean;
  className?: string;
}

export function Badge({ children, variant = 'default', pulse, className }: BadgeProps) {
  const variants = {
    default: 'bg-white text-black',
    outline: 'bg-transparent text-black',
    accent: 'bg-neo-secondary text-black',
  };
  
  return (
    <span className={cn('inline-flex items-center px-3 py-1 font-bold text-xs uppercase tracking-widest border-2 border-black rounded-full shadow-[2px_2px_0px_0px_#000]', variants[variant], className)}>
      {pulse && <span className="w-2 h-2 rounded-full bg-neo-accent mr-2 border border-black" />}
      {children}
    </span>
  );
}
