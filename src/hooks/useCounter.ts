import { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

interface UseCounterProps {
  end: number;
  duration?: number;
  start?: number;
}

export function useCounter({ end, duration = 2, start = 0 }: UseCounterProps) {
  const [count, setCount] = useState(start);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (!inView) return;

    let animationFrameId: number;
    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * (end - start) + start));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [inView, end, duration, start]);

  return { count, ref };
}
