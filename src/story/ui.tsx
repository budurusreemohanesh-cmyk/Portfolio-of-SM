import { useEffect, useState, type ReactNode } from 'react';
import { animate, AnimatePresence, motion, useMotionValue, useScroll, useSpring } from 'framer-motion';
import { Emblem } from './art';
import { CHAPTERS, goTo } from './content';

const EASE = [0.76, 0, 0.24, 1] as const;

/* ───────── Preloader: seal draws, counter runs, curtain lifts ───────── */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const ctl = animate(0, 100, {
      duration: 2.1,
      ease: [0.6, 0, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => {
        document.fonts.ready.then(() => setTimeout(onDone, 250));
      },
    });
    return () => ctl.stop();
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--paper)] text-[var(--ink)]"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <div className="relative">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}>
          <Emblem size={220} />
        </motion.div>
        <svg viewBox="0 0 200 200" className="absolute inset-0" aria-hidden>
          <text x="97" y="130" textAnchor="middle" fontSize="92" fontStyle="italic" className="f-serif draw-s draw-c">S</text>
          <text x="103" y="126" textAnchor="middle" fontSize="92" fontStyle="italic" className="f-serif draw-s draw-r">S</text>
          <text x="100" y="128" textAnchor="middle" fontSize="92" fontStyle="italic" className="f-serif draw-s">S</text>
        </svg>
      </div>
      <div className="absolute bottom-10 left-8 right-8 flex items-end justify-between">
        <span className="t-label opacity-60">A story in nine chapters</span>
        <span className="f-serif text-[clamp(3rem,8vw,6rem)] leading-none tabular-nums [text-shadow:-3px_2px_0_var(--cyan),3px_-2px_0_var(--coral)]">{String(n).padStart(3, '0')}</span>
      </div>
      <div className="absolute bottom-6 left-8 right-8 h-px bg-[rgba(241,234,218,0.2)]">
        <div className="h-full bg-[var(--coral)]" style={{ width: `${n}%` }} />
      </div>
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

/* ───────── Fixed chrome: nav, chapter tag, progress ───────── */
export function Chrome({ chapter }: { chapter: number }) {
  const { scrollYProgress } = useScroll();
  const ch = CHAPTERS[chapter];
  return (
    <>
      <header className="fixed top-0 inset-x-0 z-[80] flex items-center justify-between p-4 md:p-7 pointer-events-none text-[var(--ink)]">
        <button className="pointer-events-auto flex items-center gap-3" onClick={() => goTo('title')} data-cursor="" aria-label="Sree Mohanesh — back to the top">
          <span aria-hidden className="grid h-10 w-10 place-items-center border-2 border-[#0e0d0c] bg-[var(--coral)] shadow-[3px_3px_0_var(--cyan)] f-serif italic font-black text-[17px] tracking-[-0.06em] text-[var(--ink)] [text-shadow:1.5px_1.5px_0_#0e0d0c]">SM</span>
          <span className="f-serif italic text-lg leading-none hidden sm:block bg-[#0e0d0c] px-2 py-1">Sree Mohanesh</span>
        </button>
        <nav className="pointer-events-auto flex border border-[var(--ink)] bg-[#0e0d0c] shadow-[3px_3px_0_var(--coral)] t-label">
          {[['relics', 'Work'], ['journey', 'Story'], ['contact', 'Contact']].map(([id, l]) => (
            <button key={id} className="px-3 py-2 md:px-4 hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors" onClick={() => goTo(id)}>{l}</button>
          ))}
        </nav>
      </header>

      <div className="fixed bottom-5 left-5 md:bottom-7 md:left-7 z-[80] hidden md:block border border-[var(--ink)] bg-[#0e0d0c] px-2.5 py-1.5 text-[var(--ink)] shadow-[3px_3px_0_var(--coral)] pointer-events-none overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={chapter}
            className="t-label"
            initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '-110%' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            Ch. {String(chapter).padStart(2, '0')} — {ch.label}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="fixed right-3 top-1/2 -translate-y-1/2 z-[80] h-32 w-px bg-[rgba(241,234,218,0.25)] mix-blend-difference hidden md:block">
        <motion.div className="w-full h-full bg-[var(--ink)] origin-top" style={{ scaleY: scrollYProgress }} />
      </div>
    </>
  );
}

/* Chapter opening: the numeral is stamped onto the page, and stamps again when you touch it. */
export function ChapterMark({ no, name, className = '' }: { no: string; name: string; className?: string }) {
  const [hit, setHit] = useState(0);
  return (
    <span className={`t-label inline-flex items-center gap-4 ${className}`} onPointerEnter={() => setHit((n) => n + 1)}>
      <span className="relative grid h-14 w-14 shrink-0 place-items-center" aria-hidden>
        <motion.svg key={`b${hit}`} viewBox="-60 -60 120 120" className="absolute -inset-7" initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: [0, 1, 1, 0], scale: 1.15 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.22 }}>
          {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0,-37 V-52" transform={`rotate(${i * 30 + 8})`} stroke={i % 2 ? 'var(--sun)' : 'var(--ink)'} strokeWidth="4" strokeLinecap="round" />)}
        </motion.svg>
        <motion.span key={hit} className="grid h-full w-full place-items-center border-2 border-[#0e0d0c] bg-[var(--coral)] shadow-[4px_4px_0_var(--cyan)] f-serif text-2xl font-black italic tracking-[-0.04em] text-[var(--ink)] [text-shadow:2px_2px_0_#0e0d0c]"
          initial={{ scale: hit ? 1.7 : 3, rotate: 18, opacity: 0 }} whileInView={{ scale: 1, rotate: -7, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 520, damping: 22, delay: hit ? 0 : 0.15 }}>
          {no}
        </motion.span>
      </span>
      <span><span className="sr-only">Chapter {no} — </span>{name}</span>
    </span>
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
