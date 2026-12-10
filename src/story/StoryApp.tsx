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
import { Contact, Hobbies, Journey, Motto, Toolkit } from './scenes/Epilogue';
import './story.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function StoryApp() {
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

  // Current chapter = the last section whose top has passed 55% of the viewport. Derived from scroll position
  // (not toggle order) so pinned sections, which outlast their own height, and big jumps both stay correct.
  useGSAP(() => {
    const marks: ScrollTrigger[] = [];
    CHAPTERS.forEach((c) => marks.push(ScrollTrigger.create({
      trigger: `#${c.id}`, start: 'top 55%', end: 'max', refreshPriority: -1, // measure after every pin (the Title pin is made later, on ready)
      onToggle: (s) => setChapter(Math.max(0, marks.filter((m) => m.start <= s.scroll()).length - 1)),
    })));
  });

  return (
    <div className="story">
      <HatchDefs />
      <AnimatePresence>{!ready && <Preloader onDone={done} />}</AnimatePresence>
      <Cursor />
      <div className="grain" aria-hidden />
      <Chrome chapter={chapter} />

      <main>
        <Title ready={ready} />
        <BlankScreen />
        <Relics />
        <HoldToBuild />
        <Journey />
        <Toolkit />
        <Hobbies />
        <Motto />
        <Contact />
      </main>

      <Toaster position="bottom-right" toastOptions={{ style: { background: '#181614', color: '#f1eada', border: '2px solid #e8322b', borderRadius: 0, fontFamily: 'Inter' } }} />
    </div>
  );
}
