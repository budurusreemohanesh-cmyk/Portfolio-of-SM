import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { HatchDefs } from './art';
import { CHAPTERS, scroller } from './content';
import { Chrome, Cursor, Preloader } from './ui';
import { BlankScreen } from './scenes/Blank';
import { Title } from './scenes/Prologue';
import { PrintShop } from './scenes/Press';
import { Relics } from './scenes/Work';
import { Contact, Motto } from './scenes/Epilogue';
import { Journey } from './scenes/Journey';
import { Toolkit } from './scenes/Toolkit';
import { Hobbies } from './scenes/Hobbies';
import './story.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function StoryApp() {
  const [ready, setReady] = useState(() => sessionStorage.getItem('story_seen') === '1'); // intro plays once per visit
  const [chapter, setChapter] = useState(0);
  const done = useCallback(() => { sessionStorage.setItem('story_seen', '1'); setReady(true); }, []);

  // Smooth scroll driven by GSAP's ticker so ScrollTrigger and Lenis stay in lock-step.
  useEffect(() => {
    window.scrollTo(0, 0);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // native scroll for people who turned motion off
    const lenis = new Lenis({ lerp: 0.09 });
    scroller.lenis = lenis;
    lenis.stop();
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); scroller.lenis = null; };
  }, []);

  // Smooth scroll swallows the browser's own "scroll the focused control into view", so do it for keyboard users.
  // (The pinned projects gallery handles its own focus — see Relics.)
  useEffect(() => {
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      if (!scroller.lenis || !el.matches?.(':focus-visible')) return;
      const r = el.getBoundingClientRect();
      if (r.top < 90 || r.bottom > window.innerHeight - 40) scroller.lenis.scrollTo(r.top + window.scrollY - window.innerHeight / 3, { duration: 0.6 });
    };
    document.addEventListener('focusin', onFocus);
    return () => document.removeEventListener('focusin', onFocus);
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
    <MotionConfig reducedMotion="user">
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
        <PrintShop />
        <Journey />
        <Toolkit />
        <Hobbies />
        <Motto />
        <Contact />
      </main>

      <Toaster position="bottom-right" toastOptions={{ style: { background: '#181614', color: '#f1eada', border: '2px solid #e8322b', borderRadius: 0, fontFamily: 'Inter' } }} />
    </div>
    </MotionConfig>
  );
}
