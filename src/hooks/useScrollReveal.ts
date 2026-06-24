import { useInView } from 'react-intersection-observer';

interface ScrollRevealOptions {
  threshold?: number;
  triggerOnce?: boolean;
}

export function useScrollReveal(options: ScrollRevealOptions = { threshold: 0.1, triggerOnce: true }) {
  const { ref, inView } = useInView(options);
  
  return { ref, inView, hasBeenSeen: inView };
}
