import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { HatchDefs } from './art';
import { CHAPTERS, scroller } from './content';
import { Chrome, Cursor, Preloader } from './ui';
import { BlankScreen, Title } from './scenes/Prologue';
import { HoldToBuild, Relics } from './scenes/Work';
import { Contact, Journey, Motto, Toolkit } from './scenes/Epilogue';
import './story.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function StoryApp({ onClassic }: { onClassic: () => void }) {
  const [ready, setReady] = useState(false);
  const [chapter, setChapter] = useState(0);
  const done = useCallback(() => setReady(true), []);

  // Smooth scroll driven by GSAP's ticker so ScrollTrigger and Lenis stay in lock-step.
  useEffect(() => {
    window.scrollTo(0, 0);
    const lenis = new Lenis({ lerp: 0.09 });
    scroller.lenis = lenis;
    lenis.stop();
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); scroller.lenis = null; };
  }, []);

  useEffect(() => {
    if (!ready) return;
    scroller.lenis?.start();
    ScrollTrigger.refresh();
  }, [ready]);

  // Created after the scenes' pins (parent effects run last), so positions include pin spacing.
  useGSAP(() => {
    CHAPTERS.forEach((c, i) => ScrollTrigger.create({
      trigger: `#${c.id}`, start: 'top 55%', end: 'bottom 55%',
      onToggle: (s) => { if (s.isActive) setChapter(i); },
    }));
  });

  return (
    <div className="story">
      <HatchDefs />
      <AnimatePresence>{!ready && <Preloader onDone={done} />}</AnimatePresence>
      <Cursor />
      <div className="grain" aria-hidden />
      <Chrome chapter={chapter} onClassic={onClassic} />

      <main>
        <Title ready={ready} />
        <BlankScreen />
        <Relics />
        <HoldToBuild />
        <Journey />
        <Toolkit />
        <Motto />
        <Contact onClassic={onClassic} />
      </main>

      <Toaster position="bottom-right" toastOptions={{ style: { background: '#f1eada', color: '#12100e', border: '2px solid #12100e', borderRadius: 0, fontFamily: 'Inter' } }} />
    </div>
  );
}
