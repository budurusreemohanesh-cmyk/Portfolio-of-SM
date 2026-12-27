import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Backdrop, Figure } from '../art';
import { CYAN, NIGHT, RED, SUN } from '../content';
import { Hills } from '../ride';

/* ───────── Ch.1 — The Blank Screen: you type the first line of code, and the screen answers ───────── */
const CODE = 'void main() {\n  runApp(Sree());\n  // hello, world\n}';
const KEYS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const LETTERS = KEYS.join('');
const INKS = [RED, CYAN, SUN];
const EASE = [0.2, 0.7, 0.2, 1] as const;
const TINT: Record<string, string> = { void: CYAN, runApp: SUN, Sree: RED };

/** The things that came next: stickers thrown out of the laptop. [label, ink, left %, top %, tilt] */
const THINGS: [string, string, number, number, number][] = [
  ['₹', SUN, 16, 27, -10], ['BINGO', CYAN, 32, 17, 5], ['{ }', '#f1eada', 66, 17, -6], ['QR', SUN, 83, 28, 9],
  ['▶', '#f1eada', 15, 70, 8], ['</>', CYAN, 31, 84, -7], ['Hi!', SUN, 67, 84, 6], ['App', CYAN, 82, 71, -9],
];

function Code({ n }: { n: number }) {
  return CODE.slice(0, n).split(/(\bvoid\b|\brunApp\b|\bSree\b|\/\/.*)/).map((t, i) => (
    <span key={i} style={{ color: TINT[t], opacity: t.startsWith('//') ? 0.55 : 1 }}>{t}</span>
  ));
}

export function BlankScreen() {
  const root = useRef<HTMLElement>(null);
  const [n, setN] = useState(0);                 // characters typed
  const [phase, setPhase] = useState<'type' | 'answer' | 'flood'>('type');
  const [hit, setHit] = useState({ key: '', count: 0 });
  const [mine, setMine] = useState(false);       // someone is typing, so the ghost keeps its hands off
  const holding = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const seen = useInView(root, { amount: 0.55 });
  const reduced = useReducedMotion();
  const full = n >= CODE.length;

  /** One keystroke writes two characters; once it's all there, the next one runs it. */
  const type = useCallback((key = LETTERS[Math.floor(Math.random() * LETTERS.length)]) => {
    if (phase !== 'type') return;
    setHit((h) => ({ key: full ? 'RUN' : key, count: h.count + 1 }));
    if (full) setPhase('answer'); else setN((v) => Math.min(CODE.length, v + 2));
  }, [phase, full]);
  const typeRef = useRef(type);
  useEffect(() => { typeRef.current = type; }, [type]);
  const letGo = () => { clearInterval(holding.current); holding.current = undefined; };
  useEffect(() => letGo, []);
  useEffect(() => { if (full) letGo(); }, [full]); // holding types the code, but running it is a press of its own

  // Real keyboards work anywhere in this chapter. Letters and digits never do anything else on the page; Space scrolls,
  // so it only counts as a key once someone is in the middle of typing.
  useEffect(() => {
    if (!seen || phase === 'flood') return;
    const down = (e: KeyboardEvent) => {
      if (e.key === ' ' && mine && n > 0 && e.target === document.body) { e.preventDefault(); if (!e.repeat) type(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey || !/^[a-z0-9]$/i.test(e.key) || (e.target as HTMLElement).closest('input, textarea')) return;
      if (e.repeat && full) return;
      setMine(true);
      type(e.key.toUpperCase());
    };
    window.addEventListener('keydown', down);
    return () => window.removeEventListener('keydown', down);
  }, [seen, phase, full, mine, n, type]);

  // Left alone, the story still tells itself: a ghost types slowly, then runs it.
  useEffect(() => {
    if (!seen || mine || reduced || phase !== 'type') return;
    const t = setTimeout(() => typeRef.current(), n === 0 ? 5000 : full ? 1600 : 190);
    return () => clearTimeout(t);
  }, [seen, mine, reduced, phase, n, full]);

  useEffect(() => {
    if (phase !== 'answer') return;
    const t = setTimeout(() => setPhase('flood'), 1700);
    return () => clearTimeout(t);
  }, [phase]);

  const press = (e: PointerEvent) => {
    if (e.button) return;
    setMine(true);
    type();
    letGo();
    if (!full) holding.current = setInterval(() => typeRef.current(), 90);
  };
  const again = () => { setN(0); setMine(true); setPhase('type'); };

  return (
    <section id="blank" ref={root} className="isolate relative flex min-h-[100svh] flex-col items-center justify-center gap-10 overflow-hidden bg-[var(--paper)] px-6 py-28 text-[var(--ink)] xl:h-[100svh] xl:min-h-[640px] xl:py-0">
      <Backdrop tone="dark" />
      <Room lit={n / CODE.length} />
      <Figure className="absolute -bottom-[6%] -left-[4%] hidden w-[min(34vw,460px)] xl:block" />

      <div className="relative z-10 flex w-full max-w-[560px] flex-col gap-4 xl:contents">
        <Caption className="xl:left-[6%] xl:top-[13%]">Tirupati, 31 January. Me and a <b>blank screen</b>.</Caption>
        <Caption delay={0.25} className="xl:right-[5%] xl:top-[14%]">I typed one line, just to see. Then I <b>had to</b> know what the next one would do.</Caption>
      </div>

      <button
        type="button" data-cursor="none" className="relative z-10 block w-[min(86vw,560px)] touch-manipulation select-none text-left [-webkit-tap-highlight-color:transparent] xl:w-[min(560px,calc(100svh-190px))]"
        aria-label={full ? 'Run the code' : 'Type on the laptop'}
        onPointerDown={press} onPointerUp={letGo} onPointerLeave={letGo} onPointerCancel={letGo} onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (e.repeat && full) return; setMine(true); type(); } }}
      >
        {/* two names for one animation restart it per key; remounting would drop the finger that is pressing */}
        <span className={`block ${hit.count ? (hit.count % 2 ? 'jolt-a' : 'jolt-b') : ''}`}>
          <span className="relative block aspect-[16/10] overflow-hidden border-2 border-[var(--ink)] bg-[#141210]">
            <span className="block whitespace-pre p-[6%] f-mono text-[clamp(13px,3.6vw,21px)] leading-[1.7]" aria-hidden>
              <Code n={n} /><span className="inline-block h-[1.1em] w-[0.6em] animate-pulse bg-[var(--coral)] align-middle" />
            </span>
            <AnimatePresence>
              {full && phase === 'type' && (
                <motion.span key="run" aria-hidden className="sv-btn absolute bottom-[8%] right-[6%] bg-[var(--coral)] px-5 py-2.5 font-semibold text-[#12100e]"
                  initial={{ scale: 0, rotate: -12 }} animate={{ scale: 1, rotate: -3 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 16 }}>▶ Run</motion.span>
              )}
              {phase !== 'type' && (
                <motion.span key="answer" aria-hidden className="absolute inset-0 grid place-items-center bg-[var(--sun)] text-[#12100e]"
                  initial={{ clipPath: 'inset(50% 0 50% 0)' }} animate={{ clipPath: 'inset(0% 0 0% 0)' }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
                  <motion.span className="f-serif text-center text-[clamp(2.2rem,10vw,4.4rem)] font-black italic leading-[0.9]"
                    initial={{ scale: 2, rotate: 10 }} animate={{ scale: 1, rotate: -4 }} transition={{ type: 'spring', stiffness: 380, damping: 15, delay: 0.15 }}>Hello,<br />world!</motion.span>
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          <Keyboard hit={hit} run={full} />
        </span>
      </button>

      <div className="relative z-10 w-full max-w-[560px] xl:contents">
        <Caption key={phase === 'type' ? (full ? 'run' : 'type') : 'done'} live className="xl:bottom-[5%] xl:right-[4%]">
          {phase !== 'type' ? <>It <b>answered</b>.</> : full ? <>Now <b>run it</b>.</> : <>Your turn. <b>Press any key</b>, or tap the laptop.</>}
        </Caption>
      </div>

      <AnimatePresence>
        {phase === 'flood' && (
          <motion.div className="isolate absolute inset-0 z-20 flex flex-col items-center justify-center gap-8 px-6"
            initial={{ clipPath: 'circle(0% at 50% 50%)' }} animate={{ clipPath: 'circle(150% at 50% 50%)' }} exit={{ clipPath: 'circle(0% at 50% 50%)' }} transition={{ duration: 0.9, ease: [0.6, 0, 0.3, 1] }}>
            <Backdrop tone="red" />
            {THINGS.map(([label, ink, x, y, tilt], i) => (
              <motion.span key={label} aria-hidden drag dragConstraints={root} dragElastic={0.25} whileDrag={{ scale: 1.2, zIndex: 5 }}
                className="absolute z-10 -ml-8 -mt-8 grid h-16 min-w-16 cursor-grab place-items-center border-2 border-[#12100e] px-3 f-serif text-2xl font-black italic text-[#12100e] shadow-[5px_5px_0_#12100e] active:cursor-grabbing md:h-20 md:min-w-20 md:text-3xl"
                style={{ background: ink }}
                initial={{ left: '50%', top: '50%', scale: 0, rotate: 0 }} animate={{ left: `${x}%`, top: `${y}%`, scale: 1, rotate: tilt }} transition={{ type: 'spring', stiffness: 130, damping: 13, delay: 0.35 + i * 0.06 }}>
                {label}
              </motion.span>
            ))}
            <p className="pointer-events-none relative text-center f-serif text-[clamp(2rem,5vw,4.5rem)] italic leading-tight">
              I haven't stopped<br />since.
            </p>
            <button type="button" onClick={again} className="relative z-10 border-2 border-[#12100e] bg-[#0e0d0c] px-4 py-2 t-label hover:bg-[var(--ink)] hover:text-[#12100e]">Type it again</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/** The room: a tear-off calendar stopped at the 31st, a grilled window with the hills in it, a desk and a tumbler. */
function Room({ lit }: { lit: number }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <rect width="1600" height="900" fill="#0c0b0a" /><rect width="1600" height="900" fill="#2a2018" style={{ opacity: lit * 0.75, transition: 'opacity .3s' }} />
      <g filter="url(#rough)">
        <rect y="742" width="1600" height="158" fill="#1c1510" /><path d="M0,742 H1600 M0,792 H1600 M380,744 V790 M1190,794 V900 M700,794 V900" stroke="#3a2c20" strokeWidth="4" />
        <g className="hidden xl:block">
          <svg x="1178" y="376" width="236" height="208" viewBox="250 330 760 500" preserveAspectRatio="xMidYMid slice"><rect width="1600" height="900" fill="#1a2030" /><circle cx="860" cy="378" r="26" fill="#f1eada" /><Hills ink={NIGHT} layer="far" /><Hills ink={NIGHT} layer="mid" /></svg>
          <path d="M1170,368 H1422 V592 H1170Z M1160,592 H1432 M1220,370 V590 M1270,370 V590 M1322,370 V590 M1372,370 V590 M1172,446 H1420 M1172,520 H1420" fill="none" stroke="#5c4a39" strokeWidth="8" />
          <path d="M306,352 l54,-34 l54,34" fill="none" stroke="#5c4a39" strokeWidth="3" /><rect x="290" y="350" width="140" height="172" fill="#f1eada" /><rect x="290" y="350" width="140" height="40" fill="#c4281f" />
          <path d="M296,522 l12,5 14,-5 16,6 18,-6 14,5 20,-5 16,5 18,-5" fill="none" stroke="#a9a294" strokeWidth="4" />
          <g textAnchor="middle" className="f-serif"><text x="360" y="379" fontSize="24" fill="#f1eada">January</text><text x="360" y="488" fontSize="92" fill="#12100e">31</text></g>
        </g>
        <g className="hidden xl:block" transform="translate(-34 26)"><path d="M1240,672 h64 l-7,72 h-50Z" fill="#a9a294" stroke="#12100e" strokeWidth="4" /><path d="M1236,672 h72 v8 h-72Z" fill="#d8d1c2" stroke="#12100e" strokeWidth="4" /><path d="M1254,690 l4,44" stroke="#f1eada" strokeWidth="5" /><path d="M1258,656 q-10,-16 2,-30 M1284,656 q-10,-16 2,-30" fill="none" stroke="#f1eada" strokeWidth="4" opacity="0.5" className="hob-bob" /></g>
      </g>
    </svg>
  );
}

function Caption({ children, className, delay = 0, live }: { children: React.ReactNode; className: string; delay?: number; live?: boolean }) {
  return (
    <motion.p role={live ? 'status' : undefined} className={`caption !max-w-none xl:absolute xl:z-10 xl:!max-w-[300px] ${className}`}
      initial={{ opacity: 0, y: 40, rotate: -4 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 260, damping: 18, delay }}>
      {children}
    </motion.p>
  );
}

/** Keys tip away like a real laptop's; the one you hit drops and takes some ink. */
function Keyboard({ hit, run }: { hit: { key: string; count: number }; run: boolean }) {
  const ink = INKS[hit.count % 3];
  const cap = (k: string, cls: string, lit = hit.key === k) => (
    <span key={k} className={`grid place-items-center border border-[var(--ink)] text-[clamp(9px,2.2vw,13px)] font-bold ${cls}`} style={lit ? { background: ink, color: '#12100e', transform: 'translateY(3px)' } : { background: '#141210' }}>{k}</span>
  );
  return (
    <span className="block [perspective:900px]" aria-hidden>
      <span className="-mx-[3%] mt-1 flex origin-top flex-col gap-[5px] border-2 border-[var(--ink)] bg-[#0e0d0c] p-[2.5%] [transform:rotateX(38deg)]">
        {KEYS.map((row, r) => (
          <span key={row} className="flex justify-center gap-[5px]" style={{ paddingInline: `${r * 3.2}%` }}>
            {[...row].map((k) => cap(k, 'h-[clamp(24px,6.4vw,38px)] flex-1'))}
          </span>
        ))}
        <span className="flex justify-center gap-[5px]">
          <span className="h-[clamp(20px,5vw,30px)] w-[46%] border border-[var(--ink)] bg-[#141210]" />
          {cap('RUN', `h-[clamp(20px,5vw,30px)] w-[20%] ${run ? '!bg-[var(--coral)] !text-[#12100e]' : ''}`)}
        </span>
      </span>
    </span>
  );
}
