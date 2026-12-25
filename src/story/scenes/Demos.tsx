import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { animate, AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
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
const SHIRTS = [RED, CYAN, SUN];

function Food({ k }: { k: number }) {
  const p = { ...L, stroke: '#12100e', strokeWidth: 1.6 };
  if (k === 0) return <><path d="M6,9 L18,9 L16,21 L8,21Z" fill="#f1eada" {...p} /><path d="M10,6 Q8,4 10,1 M14,6 Q12,4 14,1" fill="none" {...p} /></>;
  if (k === 1) return <><path d="M12,3 L22,20 Q12,24 2,20Z" fill="#e39a2d" {...p} /><path d="M9,13 L12,17 M14,11 L16,16" {...p} /></>;
  return <><path d="M5,8 L19,8 L17,22 L7,22Z" fill={CYAN} {...p} /><path d="M4,8 Q12,2 20,8Z" fill="#f1eada" {...p} /></>;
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
              <g className="hob-bob" style={{ animationDelay: `${c.id * -0.4}s` }}>
                <path d="M-19,140 L-19,116 Q-18,102 0,102 Q18,102 19,116 L19,140Z" fill={SHIRTS[c.id % 3]} {...L} />
                <circle cy="88" r="14" fill="#8a5a3c" {...L} />
                <path d={c.id % 2 ? 'M-14,86 Q-12,70 2,73 Q14,75 14,86 Q4,79 -14,86Z' : 'M-14,90 Q-18,70 0,72 Q18,70 14,90 Q12,79 0,80 Q-12,79 -14,90Z'} fill="#12100e" {...L} strokeWidth={1.4} />
                <circle cx="5" cy="89" r="1.6" fill="#12100e" /><circle cx="-3" cy="89" r="1.6" fill="#12100e" />
              </g>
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
  const left = useTransform(x, (v) => v - 4), right = useTransform(x, (v) => v + 4);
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
          <motion.circle cx={left} cy={y} r="43" fill={CYAN} /><motion.circle cx={right} cy={y} r="43" fill={RED} />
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
        <motion.span key={found} aria-hidden className="pointer-events-none absolute bottom-[8cqw] left-1/2 z-10 border-2 border-[#12100e] bg-[var(--sun)] px-[3cqw] py-[1.5cqw] f-serif text-[clamp(16px,6cqw,30px)] font-black italic text-[#12100e] shadow-[-3px_-3px_0_var(--cyan),4px_4px_0_var(--magenta)]"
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

/* ───────── Chit Fund: everyone pays in, you stop the draw, one member takes the pot ───────── */
const SEATS = [[40, 116], [90, 76], [160, 60], [230, 76], [280, 116]];

function Chit() {
  const [phase, setPhase] = useState<'rest' | 'draw' | 'paid'>('rest');
  const [paid, setPaid] = useState<number[]>([]);
  const [tick, setTick] = useState(0);
  const left = [0, 1, 2, 3, 4].filter((i) => !paid.includes(i));
  const lit = phase === 'draw' ? left[tick % left.length] : phase === 'paid' ? paid[paid.length - 1] : -1;
  const month = paid.length + (phase === 'draw' ? 1 : 0);
  const finished = phase === 'paid' && !left.length;

  useEffect(() => {
    if (phase !== 'draw') return;
    const t = setInterval(() => setTick((n) => n + 1), 170);
    return () => clearInterval(t);
  }, [phase]);

  const press = () => {
    if (phase === 'draw') { setPaid([...paid, lit]); setPhase('paid'); return; }
    if (finished) setPaid([]);
    setTick(0);
    setPhase('draw');
  };

  return (
    <>
      <Hud hint={phase === 'rest'}>{phase === 'rest' ? 'Run the chit' : finished ? 'All 5 paid · ₹0 missing' : phase === 'draw' ? `Month ${month} · pot ₹5,000` : `Month ${month} · member ${lit + 1} paid`}</Hud>
      <svg viewBox="0 0 320 200" className={ART} aria-hidden>
        <ellipse cx="160" cy="140" rx="146" ry="22" fill="url(#h-light)" {...L} opacity="0.55" />
        {SEATS.map(([sx, sy], i) => (
          <g key={i} transform={`translate(${sx} ${sy})`}>
            <motion.g initial={false} animate={{ y: lit === i ? -7 : 0 }} transition={{ duration: 0.12 }}>
              <path d="M-19,26 Q-18,6 0,6 Q18,6 19,26Z" fill={lit === i ? SUN : paid.includes(i) ? CYAN : DARK} {...L} />
              <circle cy="-7" r="13" fill="#8a5a3c" {...L} />
              <path d={i % 2 ? 'M-13,-6 Q-17,-23 0,-22 Q17,-23 13,-6 Q10,-15 0,-14 Q-10,-15 -13,-6Z' : 'M-13,-9 Q-11,-24 2,-21 Q13,-20 13,-9 Q4,-16 -13,-9Z'} fill="#12100e" {...L} strokeWidth={1.4} />
              <circle cx="-4" cy="-6" r="1.5" fill="#12100e" /><circle cx="4" cy="-6" r="1.5" fill="#12100e" />
              {paid.includes(i) && <path d="M-6,17 L-1,22 L8,12" fill="none" {...L} stroke="#12100e" strokeWidth={3} />}
            </motion.g>
          </g>
        ))}
        {/* the pot */}
        <path d="M134,112 Q120,150 146,152 L174,152 Q200,150 186,112Z" fill={RED} {...L} />
        <ellipse cx="160" cy="112" rx="27" ry="6" fill={phase === 'draw' ? SUN : DARK} {...L} />
        <text x="160" y="137" textAnchor="middle" fontSize="13" fontWeight="800" fill="#12100e">{phase === 'draw' ? '₹5,000' : '₹0'}</text>
        {phase === 'draw' && SEATS.map(([sx, sy], i) => (
          <motion.g key={`in${month}-${i}`} initial={{ x: sx, y: sy - 10, opacity: 1 }} animate={{ x: 160, y: 110, opacity: 0 }} transition={{ duration: 0.55, delay: i * 0.07, opacity: { delay: 0.5 + i * 0.07, duration: 0.1 } }}>
            <circle r="7" fill={SUN} {...L} strokeWidth={1.8} /><path d="M0,-3 V3" {...L} stroke="#12100e" strokeWidth={1.6} />
          </motion.g>
        ))}
        {phase === 'paid' && [0, 1, 2, 3, 4].map((i) => (
          <motion.g key={`out${month}-${i}`} initial={{ x: 160, y: 108 }} animate={{ x: SEATS[lit][0] + 24 * (lit > 2 ? -1 : 1), y: SEATS[lit][1] + 22 - i * 5 }} transition={{ type: 'spring', stiffness: 170, damping: 17, delay: i * 0.06 }}>
            <ellipse rx="9" ry="4" fill={SUN} {...L} strokeWidth={1.8} />
          </motion.g>
        ))}
      </svg>
      <button type="button" data-cursor="none" onClick={press} className={`${KEY} absolute bottom-[3cqw] left-1/2 z-10 h-[10cqw] w-[52cqw] -translate-x-1/2 active:!translate-y-0.5`}>
        {phase === 'draw' ? 'Stop the draw!' : finished ? 'Start a new chit' : paid.length ? 'Next month' : 'Collect ₹1,000 each'}
      </button>
    </>
  );
}

const DEMOS: Record<string, () => ReactNode> = { pos: Counter, lumiere: Torch, bingo: Bingo, chit: Chit };
/** The playable miniature for a project, or its fallback (the screenshot) when there isn't one. */
export function Demo({ id, fallback }: { id: string; fallback: ReactNode }) {
  const Toy = DEMOS[id];
  return Toy ? <div className="relative h-full w-full select-none bg-[#141210] [container-type:inline-size] [-webkit-tap-highlight-color:transparent]"><Toy /></div> : fallback;
}
