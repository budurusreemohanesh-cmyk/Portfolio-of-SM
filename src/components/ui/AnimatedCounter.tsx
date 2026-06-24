import { cn } from '@/utils/cn';
import { useCounter } from '@/hooks/useCounter';

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({ end, suffix = '', prefix = '', duration = 2, className }: AnimatedCounterProps) {
  const { count, ref } = useCounter({ end, duration });

  return (
    <span ref={ref} className={cn('', className)}>
      {prefix}{count}{suffix}
    </span>
  );
}
