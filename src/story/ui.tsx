import { useEffect, useRef, useState, type ReactNode } from 'react';
import { animate, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { Stone, Triumph } from './ride';
import { CHAPTERS, goTo } from './content';

const EASE = [0.76, 0, 0.24, 1] as const;

/* ───────── Preloader: the kilometre stones count down to Tirupati ───────── */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [km, setKm] = useState(42);
  useEffect(() => {
    const ctl = animate(42, 0, { duration: 1.5, ease: [0.3, 0, 0.3, 1], onUpdate: (v) => setKm(Math.round(v)), onComplete: () => { document.fonts.ready.then(() => setTimeout(onDone, 250)); } });
    return () => ctl.stop();
  }, [onDone]);
  return (
    <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0c0b0a]" exit={{ y: '-100%' }} transition={{ duration: 0.8, ease: EASE }}>
      <Stone km={km} name="TIRUPATI" className="w-[min(46vw,210px)]" />
    </motion.div>
  );
}

/* ───────── Split text into words/chars for staggered reveals ───────── */
export function SplitChars({ text, className, charClass = 'split-char' }: { text: string; className?: string; charClass?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
          {[...word].map((c, ci) => (
            <span key={ci} className={charClass}>{c}</span>
          ))}
          {wi < text.split(' ').length - 1 && <span className={charClass}>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

/* ───────── Magnetic wrapper ───────── */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const x = useSpring(0, { stiffness: 180, damping: 14, mass: 0.4 });
  const y = useSpring(0, { stiffness: 180, damping: 14, mass: 0.4 });
  return (
    <motion.div
      className={className}
      style={{ x, y, display: 'inline-block' }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

/* ───────── Ink cursor: dot that swells with a label over [data-cursor] ───────── */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 });
  const sy = useSpring(y, { stiffness: 500, damping: 40 });
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const move = (e: PointerEvent) => { x.set(e.clientX); y.set(e.clientY); };
    const over = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button');
      setLabel(el && el.dataset.cursor !== 'none' ? el.dataset.cursor ?? '' : null); // "none" keeps the small dot, for games
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerover', over); };
  }, [x, y]);

  const big = label !== null && label !== '';
  return (
    <motion.div
      className="cursor pointer-events-none fixed left-0 top-0 z-[95] flex items-center justify-center rounded-full mix-blend-difference bg-[var(--ink)] text-[var(--paper)]"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{ width: big ? 84 : label === '' ? 36 : 10, height: big ? 84 : label === '' ? 36 : 10 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      {big && <span className="t-label !text-[10px] !tracking-[0.18em] text-center leading-tight">{label}</span>}
    </motion.div>
  );
}

/* ───────── Fixed chrome: name, nav, and the road along the bottom that the bike rides as you scroll ───────── */
export function Chrome({ chapter }: { chapter: number }) {
  const { scrollYProgress, scrollY } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const left = useTransform(x, (v) => `calc(${v * 100}% - ${v * 46}px)`);
  const spin = useTransform(scrollY, (v) => `rotate(${(v * 0.6) % 360})`);
  const opacity = useTransform(() => Math.min(1, Math.max(0, (scrollY.get() - 500) / 400)) * Math.min(1, Math.max(0, (0.965 - scrollYProgress.get()) / 0.02))); // gone at the top, and again where the big bike is parked
  const wheels = useRef<(SVGGElement | null)[]>([]);
  useMotionValueEvent(spin, 'change', (v) => { if (window.innerWidth > 767) wheels.current.forEach((g) => g?.setAttribute('transform', v)); }); // too small to see on a phone
  const [back, setBack] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => { const d = v - (scrollY.getPrevious() ?? v); if (Math.abs(d) > 4) setBack(d < 0); });
  return (
    <>
      <header className="fixed top-0 inset-x-0 z-[80] flex items-center justify-between p-4 md:p-6 pointer-events-none text-[var(--ink)]">
        <button className="f-serif pointer-events-auto bg-[#0c0b0a] px-3 pb-1.5 pt-2 text-xl leading-none" onClick={() => goTo('title')} data-cursor="" aria-label="Sree Mohanesh, back to the top">Sree<span className="hidden sm:inline"> Mohanesh</span></button>
        <nav className="pointer-events-auto flex bg-[#0c0b0a] t-label">
          {[['relics', 'Work'], ['journey', 'Story'], ['contact', 'Say hi']].map(([id, l]) => (
            <button key={id} aria-current={CHAPTERS[chapter].id === id || undefined} className="px-3 py-2.5 transition-colors hover:text-[var(--sun)] aria-[current]:text-[var(--sun)] md:px-4" onClick={() => goTo(id)}>{l}</button>
          ))}
        </nav>
      </header>

      <motion.div className="pointer-events-none fixed inset-x-0 bottom-0 z-[80] h-10" style={{ opacity }} aria-hidden>
        <div className="absolute inset-x-0 bottom-0 h-[7px] border-t-2 border-[#12100e] bg-[#3b3029]"><div className="mt-[1.5px] h-[1.5px] bg-[repeating-linear-gradient(90deg,#f1eada_0_14px,transparent_14px_26px)] opacity-70" /></div>
        <motion.div className="absolute bottom-[4px] w-[46px]" style={{ left }}>
          <svg viewBox="40 40 740 404" className="block w-full overflow-visible" style={{ transform: back ? 'scaleX(-1)' : undefined }}><Triumph wheel={(i) => ({ ref: (g) => { wheels.current[i] = g; } })} /></svg>
        </motion.div>
      </motion.div>
    </>
  );
}

/* Chapter opening: a kilometre stone at the side of the road. */
export function ChapterMark({ km, name }: { km: number; name: string }) {
  return (
    <motion.span className="inline-block origin-bottom" initial={{ rotate: -14, y: 30, opacity: 0 }} whileInView={{ rotate: -2, y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 260, damping: 14 }}>
      <Stone km={km} name={name} className="h-auto w-[92px] md:w-[112px]" /><span className="sr-only">Chapter {km}</span>
    </motion.span>
  );
}

/* Heading text whose letters jump under the pointer (each letter's box stays put, only the ink moves). */
export function Pop({ children }: { children: string }) {
  return <>
    <span className="sr-only">{children}</span>
    <span aria-hidden>
      {children.split(' ').map((w, i) => <span key={i}>{i > 0 && ' '}<span className="inline-block whitespace-nowrap">{[...w].map((c, j) => <span key={j} className="pop"><span>{c}</span></span>)}</span></span>)}
    </span>
  </>;
}

/* Reveal-on-view helper used by simple blocks. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
