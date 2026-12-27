import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { animate, AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import toast from 'react-hot-toast';
import { CYAN, DARK, PEN as L, RED, SUN } from '../content';

/* Playable miniatures of the projects, keyed by project id. Projects without one keep their screenshot.
   Everything is sized in cqw, so a demo scales with its card. */
const EASE = [0.2, 0.7, 0.2, 1] as const;
const ART = 'hobby-art absolute inset-0 h-full w-full';
const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];

function Hud({ children, hint }: { children: ReactNode; hint?: boolean }) {
  return <span role="status" className={`t-label absolute left-[3cqw] top-[3cqw] z-10 bg-[#141210] px-2 py-1 !text-[clamp(9px,2.3cqw,11px)] tabular-nums ${hint ? 'border border-[var(--ink)]' : 'text-[var(--sun)]'}`}>{children}</span>;
}
const KEY = 'sv-btn border-2 border-[#12100e] bg-[var(--sun)] text-[#12100e] font-semibold text-[clamp(11px,3cqw,15px)] leading-none active:translate-y-0.5';

/* ───────── Event POS: a 20-second rush at the counter, Wi-Fi drops included ───────── */
const MENU = [{ name: 'Chai', price: 20 }, { name: 'Samosa', price: 15 }, { name: 'Coffee', price: 30 }];

function Food({ k }: { k: number }) {
  const p = { ...L, stroke: '#12100e', strokeWidth: 1.6 };
  if (k === 0) return <><path d="M6,9 L18,9 L16,21 L8,21Z" fill="#f1eada" {...p} /><path d="M10,6 Q8,4 10,1 M14,6 Q12,4 14,1" fill="none" {...p} /></>;
  if (k === 1) return <><path d="M12,3 L22,20 Q12,24 2,20Z" fill="#e39a2d" {...p} /><path d="M9,13 L12,17 M14,11 L16,16" {...p} /></>;
  return <><path d="M5,8 L19,8 L17,22 L7,22Z" fill={CYAN} {...p} /><path d="M4,8 Q12,2 20,8Z" fill="#f1eada" {...p} /></>;
}

/** The queue. Five regulars, none of them the same person. Feet at y 140. */
function Customer({ who }: { who: number }) {
  const o = { stroke: '#12100e', strokeWidth: 2.4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
  const face = (skin: string, w = 13, h = 15) => <><ellipse cy="87" rx={w} ry={h} fill={skin} {...o} /><path d="M4,85 v2 M-4,85 v2" {...o} /></>;
  if (who === 0) return <> {/* aunty: saree, bun, jasmine, bindi */}
    <path d="M-24,140 L-19,112 Q-14,103 0,103 Q14,103 18,112 L25,140Z" fill={CYAN} {...o} /><path d="M-17,108 Q8,116 24,140 L6,140 Q0,122 -19,116Z" fill={SUN} {...o} />
    <circle cx="-14" cy="80" r="9" fill="#12100e" /><path d="M-22,76 a10,10 0 0 0 6,14" stroke="#f1eada" strokeWidth="4" strokeDasharray="1 4.5" strokeLinecap="round" fill="none" />
    {face('#8a5a3c')}<path d="M-13,86 Q-13,70 1,71 Q14,72 13,86 Q8,77 1,77 Q-8,78 -13,86Z" fill="#12100e" /><circle cx="1" cy="80" r="1.7" fill={RED} /><path d="M-3,94 q4,3 7,0" {...o} fill="none" /></>;
  if (who === 1) return <> {/* uncle: moustache, checked shirt, thinning on top */}
    <path d="M-23,140 L-21,114 Q-18,104 0,104 Q18,104 21,114 L23,140Z" fill="#f1eada" {...o} /><path d="M-13,106 V140 M-3,105 V140 M8,105 V140 M-22,118 H22 M-23,130 H23" stroke={RED} strokeWidth="1.8" />
    {face('#6f4630', 14, 14)}<path d="M-14,88 Q-17,76 -9,74 M14,88 Q17,76 9,74" stroke="#12100e" strokeWidth="5" fill="none" /><path d="M-7,94 Q0,89 7,94 Q0,97 -7,94Z" fill="#12100e" /></>;
  if (who === 2) return <> {/* student: big backpack, glasses, messy hair */}
    <rect x="-29" y="104" width="20" height="34" rx="5" fill={RED} {...o} /><path d="M-17,140 L-16,114 Q-14,105 0,105 Q14,105 16,114 L17,140Z" fill={SUN} {...o} /><path d="M-9,106 L-7,132" {...o} strokeWidth="4" />
    {face('#a06f4a', 12, 14)}<path d="M-14,84 L-15,72 L-8,75 L-6,66 L1,73 L7,65 L9,74 L15,72 L13,84 Q4,77 -14,84Z" fill="#12100e" /><path d="M-1,87 a4.5,4 0 1 1 -9,0 a4.5,4 0 1 1 9,0 M10,87 a4.5,4 0 1 1 -9,0 a4.5,4 0 1 1 9,0" fill="none" stroke="#12100e" strokeWidth="1.8" /></>;
  if (who === 3) return <> {/* delivery rider: helmet still on */}
    <path d="M-22,140 L-20,113 Q-17,104 0,104 Q17,104 20,113 L22,140Z" fill={RED} {...o} /><path d="M-20,124 H21" stroke="#f1eada" strokeWidth="5" />
    <path d="M-16,96 V84 Q-15,68 1,68 Q17,69 16,86 V97 Q8,102 -6,101Z" fill="#f1eada" {...o} /><path d="M-3,80 H16 V92 H0 Q-5,86 -3,80Z" fill="#8a5a3c" {...o} /><path d="M5,85 v2 M11,85 v2" {...o} /></>;
  return <> {/* girl from college: two plaits, dupatta */}
    <path d="M-20,140 L-16,113 Q-13,105 0,105 Q13,105 16,113 L20,140Z" fill="#c98f2b" {...o} /><path d="M-15,108 Q0,122 15,108" stroke="#f1eada" strokeWidth="6" fill="none" /><path d="M-13,90 Q-19,104 -15,120 M13,90 Q19,104 15,120" stroke="#12100e" strokeWidth="6" strokeLinecap="round" fill="none" /><path d="M-15,120 l-3,6 M15,120 l3,6" stroke={RED} strokeWidth="4" />
    {face('#7d4f35', 12, 14)}<path d="M-13,90 Q-15,70 0,70 Q15,70 13,90 Q10,77 0,76 Q-10,77 -13,90Z" fill="#12100e" /><path d="M-3,94 q4,3 7,0" {...o} fill="none" /></>;
}

function Counter() {
  const [on, setOn] = useState(false);
  const [round, setRound] = useState(0);
  const [served, setServed] = useState(0);
  const [cash, setCash] = useState(0);
  const [oops, setOops] = useState(0);
  const [line, setLine] = useState([{ id: 0, want: 0 }, { id: 1, want: 2 }, { id: 2, want: 1 }]);
  const waiting = Math.max(0, (served % 7) - 3); // the Wi-Fi drops for a few sales in every seven
  const offline = waiting > 0;

  useEffect(() => { // a timer, not the bar's animation end: reduced motion cuts animations short
    if (!on) return;
    const t = setTimeout(() => setOn(false), 20000);
    return () => clearTimeout(t);
  }, [on]);

  const serve = (k: number) => {
    const fresh = !on;
    if (fresh) { setOn(true); setRound(round + 1); setServed(0); setCash(0); }
    if (k !== line[0].want) { setOops(oops + 1); return; }
    setServed((n) => n + 1);
    setCash((c) => c + MENU[k].price);
    setLine([...line.slice(1), { id: line[2].id + 1, want: pick([0, 1, 2]) }]);
  };

  return (
    <>
      <Hud hint={!round}>{!round ? 'Serve the queue' : on ? `₹${cash} · ${served} served` : `Rush over · ₹${cash}`}</Hud>
      <svg viewBox="0 0 320 200" className={ART} aria-hidden>
        <path d="M0,138 L320,138" {...L} />
        <rect x="0" y="139" width="320" height="61" fill="url(#h-light)" opacity="0.5" />
        {/* the stall */}
        <path d="M206,60 L206,138 M306,60 L306,138" {...L} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${200 + i * 22.4},38 h22.4 v20 a11.2,9 0 0 1 -22.4,0Z`} fill={i % 2 ? '#f1eada' : RED} {...L} strokeWidth={1.8} />)}
        <rect x="196" y="106" width="116" height="32" fill={DARK} {...L} />
        <rect x="196" y="106" width="116" height="32" fill="url(#h-mid)" opacity="0.5" />
        <rect x="224" y="76" width="54" height="30" rx="3" fill={offline ? RED : CYAN} {...L} />
        <text x="251" y="95" textAnchor="middle" fontSize="11" fontWeight="800" fill="#12100e">₹{cash}</text>
        {/* Wi-Fi */}
        <g transform="translate(292 18)" fill="none" {...L} stroke={offline ? RED : 'var(--ink)'} strokeWidth={2.2}>
          <path d="M-11,-3 Q0,-13 11,-3 M-6,3 Q0,-3 6,3" /><circle cy="8" r="1.6" fill="currentColor" />
          {offline && <path d="M-10,9 L10,-11" />}
        </g>
        {/* the queue: whoever is first has a bubble */}
        <AnimatePresence initial={false}>
          {line.map((c, i) => (
            <motion.g key={c.id} initial={{ x: -40, opacity: 0 }} animate={{ x: [158, 100, 48][i], opacity: 1 }} exit={{ x: 230, y: -46, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
              <g className="hob-bob" style={{ animationDelay: `${c.id * -0.4}s` }}><Customer who={c.id % 5} /></g>
            </motion.g>
          ))}
        </AnimatePresence>
        <motion.g key={`${line[0].id}-${oops}`} initial={{ scale: 0.4 }} animate={{ scale: 1, rotate: oops ? [0, -8, 8, -4, 0] : 0 }} transition={{ duration: 0.3 }}>
          <path d="M140,34 h44 v32 h-14 l-8,10 l-4,-10 h-18Z" fill="#f1eada" stroke="#12100e" strokeWidth="2" strokeLinejoin="round" />
          <g transform="translate(150 38)"><Food k={line[0].want} /></g>
        </motion.g>
      </svg>
      {offline && <span className="absolute right-[3cqw] top-[10cqw] z-10 bg-[var(--coral)] px-1.5 py-0.5 text-[clamp(9px,2.4cqw,12px)] font-bold text-[#12100e]">Wi-Fi off · {waiting} saved</span>}
      {on && <i key={round} className="rush absolute left-0 top-0 z-10 h-1 bg-[var(--coral)]" />}
      <div className="absolute inset-x-[3cqw] bottom-[3cqw] z-10 grid h-[14cqw] grid-cols-3 gap-[3cqw]">
        {MENU.map((m, k) => (
          <button key={m.name} type="button" data-cursor="none" onClick={() => serve(k)} className={`${KEY} flex items-center justify-center gap-1`}>
            <svg viewBox="0 0 24 24" className="h-[8cqw] w-[8cqw] shrink-0" aria-hidden><Food k={k} /></svg>
            <span>{m.name}<br /><span className="text-[0.85em] font-normal">₹{m.price}</span></span>
          </button>
        ))}
      </div>
    </>
  );
}

/* ───────── Lumiere: sweep the light, find the entry pass, hold still to scan it ───────── */
const QR = '1110111101010101110111000100010111011101010101110111'; // decorative, not a real code

function Torch() {
  const box = useRef<HTMLButtonElement>(null);
  const clip = useId();
  const reduced = useReducedMotion();
  const seen = useInView(box, { amount: 0.4 });
  const [touched, setTouched] = useState(false);
  const [found, setFound] = useState(0);
  const [heat, setHeat] = useState('');
  const [pass, setPass] = useState({ x: 236, y: 120 });
  const tx = useMotionValue(90), ty = useMotionValue(110);
  const x = useSpring(tx, { stiffness: 260, damping: 28 }), y = useSpring(ty, { stiffness: 260, damping: 28 });
  const dwell = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(dwell.current), []);

  // Until someone takes over, the light wanders on its own.
  useEffect(() => {
    if (touched || reduced || !seen) return;
    const opts = { repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' } as const;
    const a = animate(tx, [70, 250], { ...opts, duration: 3.4 }), b = animate(ty, [80, 140], { ...opts, duration: 2.3 });
    return () => { a.stop(); b.stop(); };
  }, [touched, reduced, seen, tx, ty]);

  const aim = (nx: number, ny: number) => {
    setTouched(true);
    nx = Math.min(310, Math.max(10, nx)); ny = Math.min(190, Math.max(10, ny));
    tx.set(nx); ty.set(ny);
    const d = Math.hypot(nx - pass.x, ny - pass.y);
    setHeat(d < 22 ? 'Hold still…' : d < 80 ? 'Warm' : 'Cold');
    if (d >= 22) { clearTimeout(dwell.current); dwell.current = undefined; return; }
    dwell.current ??= setTimeout(() => {
      dwell.current = undefined;
      let next = pass;
      while (Math.hypot(next.x - pass.x, next.y - pass.y) < 110) next = { x: 40 + Math.random() * 240, y: 60 + Math.random() * 110 };
      setPass(next);
      setFound((n) => n + 1);
      setHeat('Cold');
    }, 420);
  };
  const follow = (e: PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    aim(((e.clientX - r.left) / r.width) * 320, ((e.clientY - r.top) / r.height) * 200);
  };
  const keys = (e: KeyboardEvent) => {
    const d = ({ ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] } as Record<string, number[]>)[e.key];
    if (d) { e.preventDefault(); aim(tx.get() + d[0], ty.get() + d[1]); }
  };

  return (
    <>
      <Hud hint={!touched}>{touched ? `${found ? `${found} let in · ` : ''}${heat}` : 'Find the pass in the dark'}</Hud>
      <button ref={box} type="button" data-cursor="none" onPointerMove={follow} onPointerDown={follow} onKeyDown={keys} style={{ touchAction: 'pan-y' }}
        className="absolute inset-0 block h-full w-full" aria-label="Move the light with the arrow keys to find the entry pass">
        <svg viewBox="0 0 320 200" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
          <clipPath id={clip}><motion.circle cx={x} cy={y} r="42" /></clipPath>
          <rect width="320" height="200" fill="#0e0d0c" /><rect width="320" height="200" fill="url(#h-light)" opacity="0.22" />
          <g clipPath={`url(#${clip})`}>
            <rect width="320" height="200" fill={SUN} />
            {/* the room */}
            <g fill="none" stroke="#12100e" strokeWidth="2" strokeLinejoin="round">
              <path d="M0,168 H320 M22,168 V66 H74 V168 M64,118 h4 M104,58 h44 v32 h-44Z M108,86 l12,-16 9,10 6,-7 9,13" />
              <path d="M186,168 v-22 h40 v22 M190,146 v-26 h32 v26" fill={CYAN} />
              <path d="M270,168 l4,-26 h22 l4,26Z M285,142 q-20,-14 -14,-36 q14,8 14,36 q0,-34 16,-40 q4,26 -16,40" fill={RED} />
            </g>
            <motion.g key={found} initial={{ scale: 0 }} animate={{ scale: 1 }}>
              <g transform={`translate(${pass.x} ${pass.y}) rotate(-8)`}>
                <rect x="-20" y="-24" width="40" height="48" rx="3" fill="#f1eada" stroke="#12100e" strokeWidth="2.4" />
                {[...QR.slice(0, 49)].map((b, i) => b === '1' && <rect key={i} x={-14 + (i % 7) * 4} y={-18 + Math.floor(i / 7) * 4} width="4" height="4" fill="#12100e" />)}
                <path d="M-14,16 H14" stroke={RED} strokeWidth="3" />
              </g>
            </motion.g>
          </g>
          <motion.circle cx={x} cy={y} r="42" fill="none" {...L} strokeWidth={3} />
        </svg>
      </button>
      {found > 0 && (
        <motion.span key={found} aria-hidden className="pointer-events-none absolute bottom-[8cqw] left-1/2 z-10 border-2 border-[#12100e] bg-[var(--sun)] px-[3cqw] py-[1.5cqw] f-serif text-[clamp(16px,6cqw,30px)] font-black italic text-[#12100e]"
          initial={{ x: '-50%', scale: 2, rotate: 8, opacity: 0 }} animate={{ x: '-50%', scale: 1, rotate: -5, opacity: [0, 1, 1, 0] }} transition={{ duration: 0.3, ease: EASE, opacity: { duration: 1.6, times: [0, 0.08, 0.8, 1] } }}>
          Come on in!
        </motion.span>
      )}
    </>
  );
}

/* ───────── Bingo: a real game against the friend on the other board. Five lines wins. ───────── */
const LINES = [0, 1, 2, 3, 4].flatMap((i) => [[0, 1, 2, 3, 4].map((j) => i * 5 + j), [0, 1, 2, 3, 4].map((j) => j * 5 + i)]).concat([[0, 6, 12, 18, 24], [4, 8, 12, 16, 20]]);
const shuffled = () => Array.from({ length: 25 }, (_, i) => ({ n: i + 1, r: Math.random() })).sort((a, b) => a.r - b.r).map((o) => o.n);
const doneLines = (board: number[], called: number[]) => LINES.filter((l) => l.every((i) => called.includes(board[i])));
const deal = () => ({ mine: shuffled(), theirs: shuffled(), called: [] as number[], turn: 'you' as 'you' | 'them' | 'won' | 'lost' });

function Bingo() {
  const [g, setG] = useState(deal);
  const [at, setAt] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const over = g.turn === 'won' || g.turn === 'lost';

  // A call lands on both boards at once; whoever called it wins a tie.
  const call = (n: number, by: 'you' | 'them') => setG((s) => {
    if (s.turn !== by || s.called.includes(n)) return s;
    const called = [...s.called, n];
    const me = doneLines(s.mine, called).length >= 5, friend = doneLines(s.theirs, called).length >= 5;
    const turn = me && (by === 'you' || !friend) ? 'won' : friend ? 'lost' : by === 'you' ? 'them' : 'you';
    return { ...s, called, turn };
  });

  useEffect(() => {
    if (g.turn !== 'them') return;
    const t = setTimeout(() => {
      const free = g.theirs.filter((n) => !g.called.includes(n));
      const worth = (n: number) => LINES.reduce((sum, l) => sum + (l.includes(g.theirs.indexOf(n)) ? l.filter((i) => g.called.includes(g.theirs[i])).length ** 2 : 0), 0);
      // ponytail: plays its best number half the time and any number otherwise, so it stays beatable
      call(Math.random() < 0.5 ? free.reduce((a, b) => (worth(b) > worth(a) ? b : a)) : pick(free), 'them');
    }, 650);
    return () => clearTimeout(t);
  }, [g]);

  const move = (e: KeyboardEvent) => {
    const d = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -5, ArrowDown: 5 } as Record<string, number>)[e.key];
    if (!d) return;
    e.preventDefault();
    const to = at + d;
    if (to < 0 || to > 24) return;
    setAt(to);
    (grid.current!.children[to] as HTMLElement).focus();
  };

  const mineDone = doneLines(g.mine, g.called), theirsDone = doneLines(g.theirs, g.called), last = g.called[g.called.length - 1];
  const tone = (board: number[], i: number, done: number[][]) =>
    done.some((l) => l.includes(i)) ? 'bg-[var(--sun)] text-[#12100e]' : g.called.includes(board[i]) ? 'bg-[var(--coral)] text-[#12100e]' : 'bg-[#141210]';
  return (
    <>
      <div className="absolute inset-0 bg-[#141210]" />
      <Hud hint={!g.called.length}>{g.turn === 'won' ? 'Bingo! You win' : g.turn === 'lost' ? 'Your friend got bingo' : !g.called.length ? 'Call a number' : g.turn === 'you' ? `Your call · ${mineDone.length}/5 lines` : 'Friend is calling…'}</Hud>
      <div ref={grid} role="group" aria-label="Your bingo board" onKeyDown={move} className="absolute bottom-[3cqw] left-[3cqw] grid h-[48cqw] w-[54cqw] grid-cols-5 gap-[0.8cqw]">
        {g.mine.map((n, i) => (
          <button key={i} type="button" data-cursor="none" tabIndex={i === at ? 0 : -1} aria-disabled={g.called.includes(n) || g.turn !== 'you'} aria-label={`${n}${g.called.includes(n) ? ', called' : ''}`}
            onFocus={() => setAt(i)} onClick={() => call(n, 'you')}
            className={`border border-[var(--ink)] text-[clamp(12px,4cqw,20px)] font-bold tabular-nums ${tone(g.mine, i, mineDone)} ${g.called.includes(n) ? '' : 'hover:bg-[var(--ink)] hover:text-[#12100e]'}`}>
            <motion.span key={String(n === last)} className="block" initial={n === last ? { scale: 2.2 } : false} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 14 }}>{n}</motion.span>
          </button>
        ))}
      </div>
      <div className="absolute bottom-[3cqw] right-[3cqw] top-[3cqw] flex w-[33cqw] flex-col items-center justify-between">
        <div className="flex w-full justify-between f-serif text-[8cqw] font-black leading-none" aria-hidden>
          {[...'BINGO'].map((c, i) => <motion.span key={i} animate={{ color: i < mineDone.length ? SUN : 'rgba(241,234,218,0.22)', rotate: i < mineDone.length ? -8 : 0, y: i < mineDone.length ? -3 : 0 }}>{c}</motion.span>)}
        </div>
        {over
          ? <button type="button" data-cursor="none" onClick={() => setG(deal())} className={`${KEY} px-[3cqw] py-[2.5cqw]`}>Deal again</button>
          : <motion.span key={last} aria-hidden className="grid h-[13cqw] w-[13cqw] place-items-center rounded-full border-2 border-[var(--ink)] bg-[var(--cyan)] f-serif text-[7cqw] font-black leading-none text-[#12100e]" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 16 }}>{last ?? '?'}</motion.span>}
        <div className="w-full" aria-hidden>
          <div className="mb-[1cqw] text-center text-[clamp(9px,2.5cqw,12px)] font-semibold opacity-70">Friend's board · {theirsDone.length}/5</div>
          <div className="mx-auto grid aspect-square w-[27cqw] grid-cols-5 gap-[0.5cqw]">
            {g.theirs.map((_, i) => <span key={i} className={`border border-[rgba(241,234,218,0.5)] transition-colors ${tone(g.theirs, i, theirsDone)}`} />)}
          </div>
        </div>
      </div>
    </>
  );
}

/* ───────── ASCII Art Generator: the real idea, live. Pictures become letters, then the letters move ───────── */
const COLS = 96, ROWS = 25;
const RAMP = ' .:-=+*#%@';
const MOTIONS = ['Wave', 'Shine', 'Rain', 'Zoom', 'Type'];
type Picture = { name: string; at: (t: number) => Float32Array };

/** Brightness of every cell of a drawing, stretched so its darkest part is empty and its brightest is solid. */
function readLight(draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement('canvas');
  el.width = COLS; el.height = ROWS;
  const c = el.getContext('2d', { willReadFrequently: true })!;
  c.fillStyle = '#000'; c.fillRect(0, 0, COLS, ROWS);
  c.scale(COLS / 200, ROWS / 95); // drawings use a 200 × 95 sheet
  draw(c);
  const px = c.getImageData(0, 0, COLS, ROWS).data;
  const out = new Float32Array(COLS * ROWS);
  let lo = 1, hi = 0;
  for (let i = 0; i < out.length; i++) {
    out[i] = (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) / 255;
    lo = Math.min(lo, out[i]); hi = Math.max(hi, out[i]);
  }
  return out.map((v) => (v - lo) / (hi - lo || 1));
}

/** A lit ring rolling in space: walk its surface, keep the nearest point in each cell. */
function ring(t: number) {
  const out = new Float32Array(COLS * ROWS), depth = new Float32Array(COLS * ROWS);
  const [ca, sa, cb, sb] = [Math.cos(t * 0.7), Math.sin(t * 0.7), Math.cos(t * 0.4), Math.sin(t * 0.4)];
  for (let u = 0; u < 6.28; u += 0.035) for (let v = 0; v < 6.28; v += 0.09) {
    const spin = (x: number, y: number, z: number) => { const y1 = y * ca - z * sa, z1 = y * sa + z * ca; return [x * cb - y1 * sb, x * sb + y1 * cb, z1]; };
    const r = 2 + Math.cos(v);
    const [x, y, z] = spin(r * Math.cos(u), r * Math.sin(u), Math.sin(v));
    const [nx, ny, nz] = spin(Math.cos(v) * Math.cos(u), Math.cos(v) * Math.sin(u), Math.sin(v));
    const near = 1 / (z + 7), col = Math.round(COLS / 2 + x * near * 46), row = Math.round(ROWS / 2 + y * near * 25);
    if (col < 0 || col >= COLS || row < 0 || row >= ROWS) continue;
    const i = row * COLS + col;
    if (near > depth[i]) { depth[i] = near; out[i] = Math.max(0.14, 0.3 + (nx * -0.4 - ny * 0.65 - nz * 0.65) * 0.75); }
  }
  return out;
}

const still = (name: string, draw: (c: CanvasRenderingContext2D) => void): Picture => {
  let light: Float32Array | undefined;
  return { name, at: () => (light ??= readLight(draw)) };
};
const PICTURES: Picture[] = [
  { name: 'Ring', at: ring },
  still('Sunrise', (c) => {
    const p = (d: string, tone: string) => { c.fillStyle = tone; c.fill(new Path2D(d)); };
    c.strokeStyle = '#777'; c.lineWidth = 3;
    for (let a = 0; a < 20; a++) { const t = (a * Math.PI) / 10; c.beginPath(); c.moveTo(100 + Math.cos(t) * 48, 48 + Math.sin(t) * 40); c.lineTo(100 + Math.cos(t) * 78, 48 + Math.sin(t) * 62); c.stroke(); }
    p('M62,48 A38,34 0 1 1 138,48 A38,34 0 1 1 62,48Z', '#fff');
    c.fillStyle = '#555'; [56, 65].forEach((y) => c.fillRect(62, y, 76, 3));
    p('M0,78 Q45,58 95,76 T200,66 V95 H0Z', '#222'); p('M0,86 Q60,74 110,86 T200,80 V95 H0Z', '#999');
  }),
  still('Bike', (c) => {
    c.translate(-8, -26); c.scale(0.9, 0.94); c.lineCap = 'round';
    const line = (d: string, w: number, tone: string) => { c.lineWidth = w; c.strokeStyle = tone; c.stroke(new Path2D(d)); };
    [62, 180].forEach((x) => { c.lineWidth = 7; c.strokeStyle = '#ddd'; c.beginPath(); c.arc(x, 98, 22, 0, 7); c.stroke(); c.lineWidth = 2; c.strokeStyle = '#666'; c.beginPath(); c.arc(x, 98, 10, 0, 7); c.stroke(); });
    line('M62,98 L104,92 L140,104 M152,54 L180,98 M146,46 L166,40', 5, '#aaa');
    c.fillStyle = '#777'; c.fill(new Path2D('M98,76 L138,76 L140,104 L100,104Z'));
    c.fillStyle = '#fff'; c.fill(new Path2D('M44,74 L84,64 L114,66 Q122,46 152,52 L156,70 L114,76Z')); c.beginPath(); c.arc(166, 62, 7, 0, 7); c.fill();
    line('M0,124 H230', 3, '#555');
  }),
];

function Ascii() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const hand = useRef<{ x: number; y: number } | null>(null); // the cell under the pointer
  const last = useRef(0);
  const began = useRef(0); // when this motion was picked, so Type starts from an empty page
  const seen = useInView(canvas, { amount: 0.2 });
  const reduced = useReducedMotion();
  const [pictures, setPictures] = useState(PICTURES);
  const [pic, setPic] = useState(0);
  const [motionAt, setMotionAt] = useState(0);
  const [touched, setTouched] = useState(false);
  const moving = !reduced || touched;

  useAnimationFrame((time) => {
    const el = canvas.current;
    if (!el || !seen || time - last.current < 45) return; // about 22 frames a second is plenty for letters
    last.current = time;
    const t = moving ? time / 1000 : 0.9;
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.round(el.clientWidth * dpr), h = Math.round(el.clientHeight * dpr);
    if (!w) return;
    if (el.width !== w || el.height !== h) { el.width = w; el.height = h; }
    const c = el.getContext('2d')!;
    c.clearRect(0, 0, w, h);
    c.font = '700 100px "JetBrains Mono", monospace';
    const size = (w / COLS / c.measureText('M').width) * 100, lineH = h / ROWS;
    c.font = `700 ${size}px "JetBrains Mono", monospace`;
    c.textBaseline = 'middle';

    const light = pictures[pic].at(t), kind = moving ? MOTIONS[motionAt] : '';
    const typed = ((((time - began.current) / 1000) * 0.32) % 1.35) * COLS * ROWS, zoom = 1 + 0.28 * Math.sin(t * 1.3), sweep = ((t * 46) % (COLS + 60)) - 20;
    for (let y = 0; y < ROWS; y++) {
      const bands = ['', '', '']; // one string per ink, so a frame is 75 draws and not 2,400
      for (let x = 0; x < COLS; x++) {
        let sx = x, sy = y, gain = 1;
        if (kind === 'Wave') { sx += Math.sin(y * 0.5 + t * 2.6) * 1.3; sy += Math.sin(x * 0.12 + t * 2) * 0.6; }
        if (kind === 'Zoom') { sx = COLS / 2 + (x - COLS / 2) / zoom; sy = ROWS / 2 + (y - ROWS / 2) / zoom; }
        if (kind === 'Shine') gain = 0.62 + Math.max(0, 1 - Math.abs(x + y * 1.4 - sweep) / 11) * 1.1;
        if (kind === 'Rain') { const fall = (t * (9 + ((x * 7) % 11)) + x * 13) % (ROWS + 12); gain = y > fall ? 0.45 : Math.max(0.45, 1.5 - (fall - y) * 0.13); }
        if (kind === 'Type' && y * COLS + x > typed) gain = 0;
        const near = hand.current;
        if (near) { // letters step aside for the pointer
          const dx = x - near.x, dy = (y - near.y) * 2, d = Math.hypot(dx, dy);
          if (d < 13) { const push = (13 - d) * 0.6; sx -= (dx / (d || 1)) * push; sy -= ((dy / (d || 1)) * push) / 2; gain *= 1.3; }
        }
        const ix = Math.round(sx), iy = Math.round(sy);
        const v = ix < 0 || iy < 0 || ix >= COLS || iy >= ROWS ? 0 : Math.min(1, light[iy * COLS + ix] * gain);
        const ch = RAMP[Math.round(v * (RAMP.length - 1))], band = v > 0.72 ? 2 : v > 0.38 ? 1 : 0;
        for (let b = 0; b < 3; b++) bands[b] += b === band ? ch : ' ';
      }
      [CYAN, RED, SUN].forEach((ink, b) => { c.fillStyle = ink; c.fillText(bands[b], 0, (y + 0.5) * lineH); });
    }
  });

  const open = async (f?: File) => {
    if (!f) return;
    try {
      const img = await createImageBitmap(f);
      const k = Math.max(200 / img.width, 95 / img.height), w = img.width * k, h = img.height * k; // fill the sheet, crop the rest
      const light = readLight((c) => c.drawImage(img, (200 - w) / 2, (95 - h) / 2, w, h));
      img.close();
      setPictures([...PICTURES, { name: 'Your photo', at: () => light }]);
      setPic(PICTURES.length);
      setTouched(true);
    } catch { toast.error('That file doesn’t open as a picture. Try a JPG or PNG.'); }
  };
  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    hand.current = { x: ((e.clientX - r.left) / r.width) * COLS, y: ((e.clientY - r.top) / r.height) * ROWS };
  };
  const away = () => { hand.current = null; };

  return (
    <>
      <Hud hint={!touched}>{touched ? `${pictures[pic].name} · ${MOTIONS[motionAt]}` : 'Pictures made of letters'}</Hud>
      <canvas ref={canvas} role="img" aria-label={`${pictures[pic].name}, drawn in letters`} onPointerMove={aim} onPointerDown={aim} onPointerLeave={away} onPointerUp={(e) => { if (e.pointerType !== 'mouse') away(); }} onPointerCancel={away}
        style={{ touchAction: 'pan-y' }} className="absolute inset-x-0 top-0 h-[47.5cqw] w-full" />
      <div className="absolute inset-x-[3cqw] bottom-[3cqw] z-10 grid h-[10.5cqw] grid-cols-3 gap-[3cqw]">
        <button type="button" data-cursor="none" className={KEY} onClick={() => { setTouched(true); setPic((pic + 1) % pictures.length); }}>Next picture</button>
        <button type="button" data-cursor="none" className={KEY} onClick={() => { setTouched(true); setMotionAt((motionAt + 1) % MOTIONS.length); began.current = last.current; }}>Next motion</button>
        <button type="button" data-cursor="none" className={KEY} onClick={() => file.current?.click()}>Your photo</button>
      </div>
      {/* read here in the browser, never uploaded */}
      <input ref={file} type="file" accept="image/*" className="hidden" tabIndex={-1} aria-hidden onChange={(e) => { open(e.target.files?.[0]); e.target.value = ''; }} />
    </>
  );
}

/* ───────── Stash: type or paste anything, and it finds its own box. Same idea and topic words as the app ───────── */
const BOXES = [
  { name: 'Food', ink: SUN, words: 'food recipe recipes cafe restaurant eat cooking cook biryani dosa idli coffee breakfast lunch dinner dessert bakery pizza burger foodie kitchen baking pasta chai samosa' },
  { name: 'Design', ink: CYAN, words: 'design designer designs ui ux figma typography inspiration mobbin dribbble behance logo branding illustration css interface icons fonts poster' },
  { name: 'Learn', ink: '#f1eada', words: 'learn learning tutorial tutorials course guide guides lecture lesson explained beginner beginners study knowledge howto book books exam' },
  { name: 'Code', ink: RED, words: 'code coding dev developer programming github git gitlab repo repository api sdk flutter python javascript typescript react backend frontend framework software npm database' },
  { name: 'Reels', ink: SUN, words: 'reel reels instagram youtube youtu shorts video' },
  { name: 'Unsorted', ink: CYAN, words: '' },
].map((b) => ({ ...b, words: new Set(b.words.split(' ')) }));
const SAMPLES = ['Hidden cafe with the best filter coffee', 'github.com/flutter/samples', 'Figma typography tips', 'Python course for beginners', 'Funny dog reel', 'Best biryani near me', 'A thought at 2 am'];

/** The topic with the most matching words. A reel about food is food first, as in the app. */
function fileInto(text: string) {
  const words = text.toLowerCase().split(/[^\p{L}\p{N}]+/u);
  const score = BOXES.map((b, i) => words.filter((w) => b.words.has(w)).length * (i === 4 ? 0.5 : 1));
  const best = Math.max(...score);
  return best ? score.indexOf(best) : 5;
}

function Stash() {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState<{ text: string; to: number }[]>([]);
  const [again, setAgain] = useState(0); // counts attempts to save something twice
  const [note, setNote] = useState('');
  const last = saved[saved.length - 1];

  const save = (e: FormEvent) => {
    e.preventDefault();
    const item = (text.trim() || SAMPLES.find((s) => !saved.some((x) => x.text === s)) || pick(SAMPLES)).slice(0, 60);
    setText('');
    if (saved.some((s) => s.text.toLowerCase() === item.toLowerCase())) { setAgain(again + 1); setNote('Already stashed'); return; }
    const to = fileInto(item);
    setSaved([...saved, { text: item, to }]);
    setNote(`Filed in ${BOXES[to].name}`);
  };

  return (
    <>
      <Hud hint={!note}>{note || 'Save anything. It files itself'}</Hud>
      <div className="absolute inset-x-[3cqw] bottom-[17cqw] grid grid-cols-6 gap-[1.5cqw]" aria-hidden>
        {BOXES.map((b, i) => {
          const count = saved.filter((s) => s.to === i).length;
          return (
            <motion.div key={b.name} animate={last?.to === i ? { y: [0, 5, 0] } : { y: 0 }} transition={{ duration: 0.3, delay: 0.75 }}>
              <svg key={`${i}-${last?.to === i ? saved.length : 0}-${last?.to === i ? again : 0}`} viewBox="0 0 60 62" className="hobby-art w-full overflow-visible">
                <path d="M4,26 L10,18 H50 L56,26Z" fill={DARK} {...L} />
                {Array.from({ length: Math.min(3, count) }, (_, k) => (
                  <motion.rect key={k} x={11 + k * 9} width="20" height="28" rx="2" fill={b.ink} stroke="#12100e" strokeWidth="2" transform={`rotate(${(k - 1) * 9} 30 30)`}
                    initial={k === count - 1 || count > 3 && k === 2 ? { y: 30 } : false} animate={{ y: 6 - (k % 2) * 3 }} transition={{ delay: 0.75, type: 'spring', stiffness: 300, damping: 15 }} />
                ))}
                <rect x="4" y="26" width="52" height="32" rx="3" fill={DARK} {...L} />
                <rect x="4" y="26" width="52" height="32" rx="3" fill="url(#h-light)" opacity="0.6" />
                {count > 0 && <text x="30" y="49" textAnchor="middle" fontSize="18" fontWeight="900" className="f-serif" fill={b.ink}>{count}</text>}
              </svg>
              <div className="mt-[0.8cqw] text-center text-[clamp(9px,2.3cqw,13px)] font-semibold leading-none">{b.name}</div>
            </motion.div>
          );
        })}
      </div>

      {/* waiting to be saved: the cards from the app's icon */}
      <AnimatePresence>
        {!last && (
          <motion.svg key="waiting" viewBox="0 0 200 60" className="hobby-art absolute left-1/2 top-[11cqw] w-[56cqw] -translate-x-1/2 overflow-visible" exit={{ opacity: 0, y: 30 }} transition={{ duration: 0.25 }} aria-hidden>
            {[{ x: 40, a: -9, ink: CYAN, d: 'M-9,3 L-2,-4 M-4,-8 L0,-12 a6,6 0 0 1 9,9 L5,1 M-1,2 L-5,6 a6,6 0 0 1 -9,-9 L-10,-7' }, { x: 100, a: 4, ink: SUN, d: 'M-6,-12 L10,-3 L-6,6Z' }, { x: 160, a: 10, ink: RED, d: 'M-13,-8 H-6 L-3,-13 H5 L8,-8 H14 V8 H-13Z M6,-1 a6,6 0 1 1 -12,0 a6,6 0 1 1 12,0' }].map((c, i) => (
              <g key={i} transform={`translate(${c.x} 32) rotate(${c.a})`}>
                <g className="hob-bob" style={{ animationDelay: `${i * -0.45}s` }}>
                  <rect x="-22" y="-27" width="44" height="54" rx="4" fill={c.ink} {...L} />
                  <path d={c.d} fill="none" stroke="#12100e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
            ))}
          </motion.svg>
        )}
      </AnimatePresence>

      {/* the card being filed: read it, then watch it drop */}
      {last && (
        <motion.div key={saved.length} aria-hidden className="pointer-events-none absolute z-10 w-[44cqw] -translate-x-1/2 border-2 border-[#12100e] px-[2.5cqw] py-[2cqw] text-[clamp(11px,3cqw,16px)] font-semibold leading-tight text-[#12100e] [overflow-wrap:anywhere]"
          style={{ background: BOXES[last.to].ink }}
          initial={{ left: '50%', top: '4%', scale: 0.5, rotate: -8, opacity: 0 }}
          animate={{ left: ['50%', '50%', `${10.7 + last.to * 15.7}%`], top: ['4%', '13%', '50%'], scale: [0.5, 1, 0.22], rotate: [-8, 3, 0], opacity: [1, 1, 0] }}
          transition={{ duration: 0.95, times: [0, 0.35, 1], ease: ['easeOut', 'easeIn'], opacity: { duration: 0.95, times: [0, 0.94, 1] } }}>
          {last.text}
        </motion.div>
      )}

      <form onSubmit={save} className="absolute inset-x-[3cqw] bottom-[3cqw] z-10 grid h-[10.5cqw] grid-cols-[2.1fr_1fr] gap-[3cqw]">
        {/* 16px or larger, or iPhones zoom the page in */}
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={60} aria-label="A link or anything else to save" placeholder="Type anything" autoComplete="off"
          className="min-w-0 border-2 border-[var(--ink)] bg-[#0e0d0c] px-[2.5cqw] text-[16px] text-[var(--ink)] outline-none placeholder:text-[rgba(241,234,218,0.5)] focus:border-[var(--sun)]" />
        <button type="submit" data-cursor="none" className={KEY}>{text.trim() ? 'Stash it' : 'Try one'}</button>
      </form>
    </>
  );
}

/* ───────── TechSpark: the hall fills up while you choose. Take a seat, pay before the hold runs out, get your pass ───────── */
const FEST = [{ name: 'InnoHacks 2.0', kind: 'Hackathon', ink: '#FFCA28' }, { name: 'Code Crime Scene', kind: 'TechXplore', ink: '#10B981' }, { name: 'Idea Pitching', kind: 'Spotlight', ink: '#FF7A18' }];
const SEATS = 20, HOLD = 900; // seats in a hall; seconds a seat is held, as on the real site
const FILL = [7, 12, 2, 16, 9, 5, 18, 11, 0, 14, 6, 19, 3, 13, 8, 17, 1, 10, 15, 4]; // the order people sit down in
const EARLY = [8, 5, 11];

function Spark() {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.4 });
  const [taken, setTaken] = useState(EARLY);
  const [mine, setMine] = useState<number | null>(null);
  const [left, setLeft] = useState(HOLD);
  const [paid, setPaid] = useState(false);
  const [note, setNote] = useState('');
  const holding = mine !== null && !paid;

  useEffect(() => { // everyone else, signing up
    if (!seen || paid) return;
    const t = setInterval(() => setTaken((now) => { const k = pick([0, 1, 2]), next = now.map((n, i) => (i === k ? Math.min(SEATS, n + 1) : n)); return next.every((n) => n === SEATS) && mine === null ? EARLY : next; }), 900);
    return () => clearInterval(t);
  }, [seen, paid, mine]);
  useEffect(() => { // 15 minutes, in about ten seconds
    if (!holding) return;
    if (left <= 0) { const t = setTimeout(() => { setMine(null); setNote('Too slow. The seat went back'); }, 0); return () => clearTimeout(t); }
    const t = setTimeout(() => setLeft((n) => Math.max(0, n - 9)), 100);
    return () => clearTimeout(t);
  }, [holding, left]);

  const take = (i: number) => { if (taken[i] >= SEATS) return; setMine(i); setLeft(HOLD); setPaid(false); setNote(''); };
  const again = () => { setMine(null); setPaid(false); setTaken(EARLY); setNote(''); };
  const ev = FEST[mine ?? 0];
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden bg-[#0b0a0b]">
      {/* the stage lights */}
      <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden><path d="M20,-4 L-20,104 H52Z" fill="#ff8f00" opacity="0.12" /><path d="M80,-4 L44,104 H116Z" fill="#ffb020" opacity="0.1" /><path d="M140,-4 L108,104 H180Z" fill="#ff2722" opacity="0.14" /></svg>
      <Hud hint={mine === null && !note}>{paid ? 'You are in' : holding ? `Seat held ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : note || 'Pick an event before it fills'}</Hud>
      {mine === null ? (
        <div className="absolute inset-x-[3cqw] bottom-[4cqw] top-[13cqw] grid grid-cols-3 gap-[2.4cqw]">
          {FEST.map((f, i) => { const free = SEATS - taken[i]; return (
            <button key={f.name} type="button" data-cursor="none" onClick={() => take(i)} disabled={!free} aria-label={free ? `${f.name}, ${free} seats left. Take one` : `${f.name}, full`}
              className="sv-btn flex flex-col border bg-[#161314] p-[2.2cqw] text-left disabled:opacity-45" style={{ borderColor: free ? f.ink : 'rgba(255,255,255,.2)' }}>
              <span className="text-[clamp(8px,2.1cqw,12px)] font-semibold leading-none" style={{ color: f.ink }}>{f.kind}</span>
              <span className="f-serif mt-[1.4cqw] text-[clamp(13px,4.3cqw,27px)] leading-[0.95]">{f.name}</span>
              <svg viewBox="0 0 50 40" className="mt-auto w-full" aria-hidden>{FILL.map((order, s) => <Seat key={s} s={s} fill={order < taken[i] ? '#3a3436' : f.ink} />)}</svg>
              <span className="mt-[1.6cqw] text-[clamp(9px,2.5cqw,14px)] font-semibold leading-none tabular-nums">{free ? `${free} left` : 'Full'}</span>
            </button>
          ); })}
        </div>
      ) : (
        <>
          {/* the pass: printed as soon as it is paid for */}
          <motion.div key={mine} className="absolute left-[8cqw] top-[15cqw] flex h-[27cqw] w-[84cqw] bg-[#f1eada] text-[#12100e]" initial={{ y: 60, opacity: 0, rotate: 3 }} animate={{ y: 0, opacity: 1, rotate: paid ? -2 : 0 }} transition={{ type: 'spring', stiffness: 220, damping: 18 }}>
            <span className="w-[3cqw] shrink-0" style={{ background: ev.ink }} />
            <span className="flex min-w-0 flex-1 flex-col p-[3cqw]">
              <span className="text-[clamp(8px,2.2cqw,13px)] font-semibold leading-none">TechSpark 2026 · {ev.kind}</span>
              <span className="f-serif mt-[1.6cqw] text-[clamp(18px,6.6cqw,42px)] leading-[0.95]">{ev.name}</span>
              <span className="mt-auto text-[clamp(8px,2.3cqw,13px)] font-semibold leading-none">SVCE Tirupati · Admit one</span>
            </span>
            <span className="relative w-[24cqw] shrink-0 border-l-2 border-dashed border-[#12100e]/40 p-[3.4cqw]">
              <svg viewBox="0 0 28 28" className="h-full w-full" aria-hidden>{[...QR.slice(0, 49)].map((b, i) => b === '1' && <motion.rect key={i} x={(i % 7) * 4} y={Math.floor(i / 7) * 4} width="4.1" height="4.1" fill="#12100e" initial={false} animate={{ opacity: paid ? 1 : 0.1 }} transition={{ delay: paid ? i * 0.012 : 0, duration: 0.1 }} />)}</svg>
            </span>
            {paid && <motion.span aria-hidden className="f-serif absolute bottom-[1.5cqw] right-[20cqw] border-[0.6cqw] border-[#c4281f] px-[2cqw] py-[0.6cqw] text-[clamp(14px,5cqw,32px)] leading-none text-[#c4281f]" initial={{ scale: 2.6, opacity: 0, rotate: 4 }} animate={{ scale: 1, opacity: 1, rotate: -9 }} transition={{ delay: 0.6, duration: 0.22, ease: EASE }}>Paid</motion.span>}
          </motion.div>
          {!paid && <span className="absolute left-[8cqw] top-[43.6cqw] h-[1.2cqw] w-[84cqw] bg-white/15"><i className="block h-full origin-left" style={{ background: left < 240 ? RED : ev.ink, transform: `scaleX(${left / HOLD})` }} /></span>}
          <button key={String(paid)} type="button" autoFocus data-cursor="none" onClick={paid ? again : () => setPaid(true)} className={`${KEY} absolute bottom-[4cqw] left-[8cqw] h-[10.5cqw] w-[84cqw]`}>{paid ? 'Pass sent to your inbox. Go again' : 'Pay now and keep the seat'}</button>
        </>
      )}
    </div>
  );
}
function Seat({ s, fill }: { s: number; fill: string }) {
  return <path transform={`translate(${(s % 5) * 10 + 1} ${Math.floor(s / 5) * 10 + 1})`} d="M2.2,0 H5.8 Q7,0 7,1.2 V4.6 H1 V1.2 Q1,0 2.2,0Z M0,3.4 H0.6 V5.2 H7.4 V3.4 H8 V7 Q8,7.8 7.2,7.8 H0.8 Q0,7.8 0,7Z" fill={fill} style={{ transition: 'fill .3s' }} />;
}

const DEMOS: Record<string, () => ReactNode> = { techspark: Spark, pos: Counter, lumiere: Torch, bingo: Bingo, ascii: Ascii, stash: Stash };
/** The playable miniature for a project, or its fallback (the screenshot) when there isn't one. */
export function Demo({ id, fallback }: { id: string; fallback: ReactNode }) {
  const Toy = DEMOS[id];
  return Toy ? <div className="relative h-full w-full select-none bg-[#141210] [container-type:inline-size] [-webkit-tap-highlight-color:transparent]"><Toy /></div> : fallback;
}
