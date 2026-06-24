import { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  loading?: boolean;
  icon?: ReactNode;
  magnetic?: boolean;
}

export function Button({ 
  children, 
  className, 
  variant = 'primary', 
  size = 'md', 
  href, 
  loading, 
  icon, 
  magnetic, 
  ...props 
}: ButtonProps) {
  
  const baseClasses = 'inline-flex items-center justify-center font-display font-bold uppercase tracking-wide border-4 border-black transition-all duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none';
  
  const variants = {
    primary: 'bg-neo-accent text-white shadow-neo-sm hover:bg-black',
    secondary: 'bg-neo-secondary text-black shadow-neo-sm hover:bg-white',
    ghost: 'bg-transparent border-transparent text-black hover:border-black hover:bg-white',
    gradient: 'bg-neo-muted text-black shadow-neo-sm hover:bg-white' // replace gradient with muted color
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-7 py-4 text-base',
    lg: 'px-10 py-5 text-lg'
  };
  
  const combinedClasses = cn(baseClasses, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} className={combinedClasses}>
        {icon && <span className="mr-2">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
}
