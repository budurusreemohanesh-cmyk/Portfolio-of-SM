import { useState, useEffect, useRef } from 'react';
import { cn } from '@/utils/cn';
import { AnimatePresence, motion } from 'framer-motion';

interface PreloaderProps {
  className?: string;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function Preloader({ className }: PreloaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentVal, setCurrentVal] = useState(0);
  const [showEnter, setShowEnter] = useState(false);
  const requestRef = useRef<number>(null);
  const startTimeRef = useRef<number | null>(null);

  const duration = 4000; // 4 seconds total
  const targetVal = 100;

  const updateCounter = (currentTime: number) => {
    if (startTimeRef.current === null) {
      startTimeRef.current = currentTime;
    }
    
    const elapsed = currentTime - startTimeRef.current;
    const progressRatio = Math.min(elapsed / duration, 1);
    
    const easedProgress = easeInOutCubic(progressRatio);
    const val = Math.floor(easedProgress * targetVal);
    
    setProgress(easedProgress * 100);
    setCurrentVal(val);

    if (progressRatio < 1) {
      requestRef.current = requestAnimationFrame(updateCounter);
    } else {
      setTimeout(() => {
        setShowEnter(true);
      }, 500);
    }
  };

  useEffect(() => {
    // Lock body scroll
    if (isVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isVisible]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(updateCounter);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  const handleEnter = () => {
    setIsVisible(false);
  };

  useEffect(() => {
    if (!showEnter || !isVisible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        handleEnter();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showEnter, isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className={cn(
            "fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-neo-yellow text-black px-6 md:px-12 border-b-8 border-black",
            className
          )}
        >
          <main className="flex-grow flex flex-col items-center justify-center relative z-10 w-full pt-[64px] pb-[80px]">
            {/* Animated Logomark Area */}
            <div className="mb-12 w-32 h-32 flex items-center justify-center">
              {/* Future logo placement */}
            </div>

            {/* The Counter */}
            <div className="flex flex-col items-center">
              <div 
                className="font-heading font-black text-9xl tracking-tighter transition-all duration-300"
                style={{
                  color: currentVal === 100 ? '#000000' : 'rgba(0,0,0,0.7)',
                }}
              >
                {currentVal.toString().padStart(3, '0')}
              </div>

              {/* Progress Bar */}
              <div 
                className="mt-8 w-[300px] h-4 border-4 border-black bg-white overflow-hidden relative shadow-neo-sm"
              >
                <div 
                  className="h-full bg-neo-pink border-r-4 border-black transition-all duration-75" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              {/* Enter Button */}
              <button 
                onClick={handleEnter}
                className={cn(
                  "mt-12 px-12 py-4 bg-white border-4 border-black text-black font-heading font-black text-xl hover:-translate-y-2 hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:bg-neo-blue active:translate-y-1 active:translate-x-1 active:shadow-none transition-all uppercase tracking-widest cursor-pointer",
                  showEnter ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-[20px] invisible"
                )}
              >
                Enter System
              </button>
            </div>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
