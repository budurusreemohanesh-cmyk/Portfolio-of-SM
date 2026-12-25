import { useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Backdrop, Portrait } from '../art';
import { CINEMA, CYAN, DARK, INK, JOURNEY, PAPER, PEN as L, PHONE, RED, SUN, popIn, type JourneyItem } from '../content';
import { useContent } from '../store';
import { ChapterMark, Pop, Reveal } from '../ui';

const SIZE = { wide: 'md:col-span-2 lg:col-span-4', tall: 'md:row-span-2 lg:col-span-2', sq: 'lg:col-span-2' } as const;
const SPRING = { type: 'spring', stiffness: 260, damping: 18 } as const;

/* ───────── The scenes: one small drawing per milestone, moved on by every press (n) ───────── */
function gear(r: number, teeth: number) {
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) for (const [a, rr] of [[0, r - 7], [0.2, r], [0.45, r], [0.65, r - 7]]) {
    const t = ((i + a) / teeth) * Math.PI * 2;
    pts.push(`${(Math.cos(t) * rr).toFixed(1)},${(Math.sin(t) * rr).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
}
const GEARS = [{ x: 70, y: 100, r: 42, teeth: 12, fill: RED }, { x: 130, y: 66, r: 30, teeth: 8, fill: SUN }, { x: 164, y: 112, r: 23, teeth: 6, fill: CYAN }];

/** Asking how things work: gears turn, the question gets its answer. */
function Study({ n }: { n: number }) {
  const got = n % 2 === 1;
  return <>
    {GEARS.map((g, i) => (
      <g key={i} transform={`translate(${g.x} ${g.y})`}>
        <motion.g initial={false} animate={{ rotate: (n * 1080) / g.teeth * (i % 2 ? -1 : 1) }} transition={{ duration: 1.1, ease: [0.3, 0.8, 0.3, 1] }}>
          <g className="gear" style={{ animationDuration: `${g.teeth * 1.5}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}>
            <path d={gear(g.r, g.teeth)} fill={g.fill} {...L} /><circle r={g.r * 0.36} fill={DARK} {...L} /><circle cy={-g.r * 0.6} r="2.5" fill={INK} />
          </g>
        </motion.g>
      </g>
    ))}
    <motion.g key={n} initial={{ scale: n ? 0.3 : 1 }} animate={{ scale: 1 }} transition={SPRING}>
      <path d="M22,8 H70 V46 H52 L44,58 L40,46 H22Z" fill={got ? SUN : PAPER} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <text x="46" y="38" textAnchor="middle" fontSize="30" fontWeight="900" className="f-serif" fill={INK}>{got ? '!' : '?'}</text>
    </motion.g>
  </>;
}

/** Event night: the lights swing, the crowd jumps, confetti goes up. */
function Stage({ n }: { n: number }) {
  return <>
    {[[34, 1], [166, -1]].map(([x, d]) => (
      <motion.g key={x} style={{ transformBox: 'view-box', transformOrigin: `${x}px 14px` }} initial={false} animate={{ rotate: d * (n % 2 ? -26 : -4) - d * 12 }} transition={SPRING}>
        <path d={`M${x},14 L${x - 24},112 H${x + 24}Z`} fill={d > 0 ? SUN : CYAN} opacity="0.75" /><circle cx={x} cy="14" r="8" fill={DARK} {...L} />
      </motion.g>
    ))}
    <path d="M30,14 H170" {...L} />
    <path d="M40,112 H160 V126 H40Z" fill={RED} {...L} />
    <path d="M100,112 V72 M90,112 H110" {...L} /><circle cx="100" cy="66" r="7" fill={PAPER} stroke={INK} strokeWidth="2" />
    {[24, 50, 76, 102, 128, 154, 180].map((x, i) => (
      <motion.g key={`${i}-${n}`} initial={{ y: 0 }} animate={n ? { y: [0, -14, 0, -7, 0] } : { y: 0 }} transition={{ duration: 0.8, delay: (i % 3) * 0.07 }}>
        <path d={`M${x - 11},162 Q${x - 11},146 ${x},146 Q${x + 11},146 ${x + 11},162Z M${x - 9},150 L${x - 13},132 M${x + 9},150 L${x + 13},132`} fill={DARK} {...L} /><circle cx={x} cy="139" r="8" fill="#8a5a3c" {...L} />
      </motion.g>
    ))}
    {n > 0 && Array.from({ length: 16 }, (_, i) => (
      <motion.rect key={`${n}-${i}`} width="6" height="9" fill={[SUN, CYAN, RED, PAPER][i % 4]} initial={{ x: 97, y: 96, opacity: 1, rotate: 0 }}
        animate={{ x: 97 + Math.cos(i * 2.4) * (40 + (i % 4) * 14), y: [96, 20 + (i % 5) * 9, 118], opacity: [1, 1, 0], rotate: i * 70 }} transition={{ duration: 1.4, ease: 'easeOut' }} />
    ))}
  </>;
}

/** A poster that never stops being redesigned. [sun x, y, r] [block x, y, w, h] [headline y] [paper, sun, block] */
const LAYOUTS = [
  { sun: [116, 54, 24], box: [66, 88, 68, 26], head: 128, ink: [PAPER, RED, CYAN] },
  { sun: [84, 104, 32], box: [66, 20, 26, 60], head: 28, ink: [SUN, CYAN, RED] },
  { sun: [100, 58, 36], box: [66, 104, 68, 12], head: 124, ink: [CYAN, SUN, INK] },
  { sun: [82, 40, 16], box: [104, 20, 30, 94], head: 128, ink: [RED, PAPER, SUN] },
];
function Poster({ n }: { n: number }) {
  const v = LAYOUTS[n % LAYOUTS.length];
  return (
    <motion.g initial={false} animate={{ rotate: n % 2 ? 3 : -3 }} transition={SPRING}>
      <motion.rect x="56" y="10" width="88" height="138" {...L} initial={false} animate={{ fill: v.ink[0] }} />
      <motion.circle initial={false} animate={{ cx: v.sun[0], cy: v.sun[1], r: v.sun[2], fill: v.ink[1] }} transition={SPRING} stroke={INK} strokeWidth="2" />
      <motion.rect initial={false} animate={{ x: v.box[0], y: v.box[1], width: v.box[2], height: v.box[3], fill: v.ink[2] }} transition={SPRING} stroke={INK} strokeWidth="2" />
      <motion.g initial={false} animate={{ y: v.head }} transition={SPRING}><path d="M68,0 H112 M68,9 H98" stroke={INK} strokeWidth="5" strokeLinecap="round" /></motion.g>
      <motion.g initial={false} animate={{ x: v.box[0] + v.box[2], y: v.box[1] + v.box[3] }} transition={{ ...SPRING, damping: 26 }}>
        <path d="M0,0 L4,20 L9,14 L17,15Z" fill={PAPER} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      </motion.g>
    </motion.g>
  );
}

/** Hackathon: hours fly, chai cups pile up, and on the fifth the demo works. */
function Night({ n }: { n: number }) {
  const cups = n % 6, works = cups === 5;
  return <>
    <path d="M152,8 A16,16 0 1 0 166,34 A13,13 0 0 1 152,8Z" fill={SUN} {...L} />
    <circle cx="58" cy="54" r="38" fill={works ? SUN : DARK} {...L} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M58,20 V25" {...L} stroke={works ? INK : 'var(--ink)'} transform={`rotate(${i * 30} 58 54)`} />)}
    <g transform="translate(58 54)" {...L} stroke={works ? INK : 'var(--ink)'} strokeWidth={4}>
      <motion.path d="M0,0 V-16" initial={false} animate={{ rotate: -90 + n * 60 }} style={{ transformBox: 'view-box', transformOrigin: '0px 0px' }} transition={{ duration: 0.8 }} />
      <motion.path d="M0,0 V-25" strokeWidth={2.6} initial={false} animate={{ rotate: n * 720 }} style={{ transformBox: 'view-box', transformOrigin: '0px 0px' }} transition={{ duration: 0.8 }} />
    </g>
    <path d="M6,146 H194" {...L} />
    <path d="M22,146 L28,112 H88 L94,146Z" fill={DARK} {...L} /><rect x="32" y="116" width="52" height="24" fill={works ? CYAN : 'url(#h-mid)'} {...L} strokeWidth={1.6} />
    <AnimatePresence>
      {Array.from({ length: cups }, (_, i) => (
        <motion.path key={i} d={`M${128 + (i % 2) * 6},${124 - i * 20} h26 l-4,22 h-18Z`} fill={[RED, SUN, CYAN][i % 3]} {...L} initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ x: 60, y: 30, rotate: 80, opacity: 0 }} transition={SPRING} />
      ))}
      {works && (
        <motion.g key="works" initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: -5 }} exit={{ scale: 0 }} transition={SPRING}>
          <path d="M2,84 L16,78 L12,64 L30,72 L46,60 L58,72 L78,62 L82,76 L102,76 L92,90 L104,104 L84,104 L76,118 L58,108 L40,118 L32,106 L10,110 L18,96Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <text x="53" y="95" textAnchor="middle" fontSize="15" fontWeight="900" fontStyle="italic" className="f-serif" fill={PAPER}>It works!</text>
        </motion.g>
      )}
    </AnimatePresence>
  </>;
}

/** The internship: tick off screens, state, data; the last press ships it. */
const STEPS = ['Screens', 'State', 'Data', 'Shipped'];
function Ship({ n }: { n: number }) {
  const step = n % 5, gone = step === 4;
  return <>
    {STEPS.map((s, i) => (
      <g key={s} transform={`translate(8 ${22 + i * 32})`}>
        <rect width="20" height="20" fill={i < step ? [SUN, CYAN, PAPER, RED][i] : DARK} {...L} />
        {i < step && <motion.path d="M4,10 L9,16 L18,2" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.25 }} />}
        <text x="30" y="16" fontSize="16" fontWeight="700" fill="var(--ink)" opacity={i < step ? 1 : 0.55}>{s}</text>
      </g>
    ))}
    <path d="M122,150 H190 M132,150 V140 M180,150 V140" {...L} />
    {gone && [0, 1, 2, 3, 4].map((i) => <motion.circle key={i} r="10" fill={PAPER} stroke={INK} strokeWidth="2" initial={{ cx: 156, cy: 142, opacity: 1 }} animate={{ cx: 156 + (i - 2) * 20, cy: 146 - (i % 2) * 10, opacity: 0 }} transition={{ duration: 1.1, delay: 0.1 }} />)}
    <motion.g initial={false} animate={{ y: gone ? -230 : 0 }} transition={gone ? { duration: 1, ease: [0.6, 0, 0.9, 0.5], delay: 0.15 } : { ...SPRING, damping: 14 }}>
      <g className="hob-bob">
        <motion.path d="M146,120 L156,150 L166,120Z" fill={SUN} stroke={RED} strokeWidth="3" strokeLinejoin="round" initial={false} animate={{ opacity: step > 2 ? 1 : 0 }} />
        <path d="M140,96 L126,122 H142Z M172,96 L186,122 H170Z" fill={CYAN} {...L} />
        <path d="M156,24 Q180,52 172,122 H140 Q132,52 156,24Z" fill={PAPER} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" /><path d="M156,24 Q168,38 171,56 H141 Q144,38 156,24Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="156" cy="78" r="10" fill={CYAN} stroke={INK} strokeWidth="2.4" />
      </g>
    </motion.g>
  </>;
}

const SCENES: Record<NonNullable<JourneyItem['art']>, (p: { n: number }) => ReactNode> = { study: Study, stage: Stage, poster: Poster, night: Night, ship: Ship };

/* ───────── Ch.4 — The Journey: comic-page panels, each one still running ───────── */
export function Journey() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(CINEMA, () => {
      gsap.utils.toArray<HTMLElement>('.panel-inner').forEach((el) => {
        gsap.fromTo(el, { yPercent: -12 }, {
          yPercent: 12, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    });
    // Phones: years stamp down, captions pop in after them.
    gsap.matchMedia().add(PHONE, () => {
      const q = (s: string) => root.current!.querySelectorAll(s);
      popIn(q('.outline-text'), { scale: 1.8, rotate: -10, y: 0, skewX: 0 });
      popIn(q('.panel .caption'), { rotate: 3 });
    });
  }, { scope: root });

  const panels = useContent((s) => s.journey);
  return (
    <section id="journey" ref={root} className="isolate relative bg-[var(--paper)] px-5 py-28 md:px-10 md:py-40">
      <Backdrop tone="sky" />
      <div className="mx-auto max-w-7xl">
        <Reveal><ChapterMark no="IV" name="The journey" /></Reveal>
        <Reveal delay={0.1}>
          <h2 className="f-serif font-black uppercase leading-[0.85] text-[clamp(3rem,8vw,8rem)] mt-4"><Pop>How he</Pop><br /><Pop>got</Pop> <span className="italic font-light normal-case"><Pop>here</Pop></span>.</h2>
        </Reveal>
        <Reveal delay={0.2}><p className="mt-6 text-lg opacity-80">Press a panel to set it going. Keep pressing.</p></Reveal>

        <div className="mt-12 grid gap-5 md:auto-rows-[minmax(300px,auto)] md:grid-flow-dense md:max-lg:grid-cols-2 md:max-lg:[&>*:nth-child(5)]:col-span-2 lg:grid-cols-6">
          {panels.slice(0, 1).map((j, i) => <Panel key={i} j={j} i={i} at={0} />)}
          <Face />
          {panels.slice(1).map((j, i) => <Panel key={i + 1} j={j} i={i + 2} at={i + 1} />)}
        </div>
      </div>
    </section>
  );
}

function ComicCell({ children, className = '', i }: { children: ReactNode; className?: string; i: number }) {
  return (
    <motion.div
      className={`panel ${className}`}
      style={{ rotate: i % 2 ? 0.6 : -0.6 }}
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      {children}
    </motion.div>
  );
}

const COVER = 'absolute inset-0 z-10 block h-full w-full select-none focus-visible:!outline-offset-[-8px] [-webkit-tap-highlight-color:transparent]';

/** The portrait: his eyes follow the pointer, and he winks back. */
const LINES = [<>The one behind <b>the screen</b>.</>, <>Yes, he <b>saw that</b>.</>, <>He's <b>watching you</b> scroll.</>, <>Go on, <b>say hi</b>. Last chapter.</>];
function Face() {
  const cell = useRef<HTMLDivElement>(null);
  const seen = useInView(cell);
  const [n, setN] = useState(0);
  const [wink, setWink] = useState(false);
  useEffect(() => {
    if (!seen) return;
    const look = (e: globalThis.PointerEvent) => {
      const el = cell.current!, r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.42), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160);
      el.style.setProperty('--ex', `${((dx / d) * 5 * k).toFixed(2)}px`);
      el.style.setProperty('--ey', `${((dy / d) * 2.6 * k).toFixed(2)}px`);
    };
    window.addEventListener('pointermove', look);
    window.addEventListener('pointerdown', look);
    return () => { window.removeEventListener('pointermove', look); window.removeEventListener('pointerdown', look); };
  }, [seen]);
  useEffect(() => {
    if (!wink) return;
    const t = setTimeout(() => setWink(false), 420);
    return () => clearTimeout(t);
  }, [wink, n]);

  return (
    <ComicCell className="min-h-[380px] md:row-span-2 lg:col-span-2" i={1}>
      <div ref={cell} className="absolute inset-0" style={{ '--wink': wink ? 1 : 0 } as React.CSSProperties}>
        <div className="panel-inner absolute inset-[-14%_0] halftone"><Portrait className="absolute inset-0 h-full w-full" /></div>
        <button type="button" data-cursor="none" className={COVER} aria-label="Say hello to Sree" onClick={() => { setN(n + 1); setWink(true); }} />
        <p role="status" className="caption pointer-events-none absolute left-3 top-3 z-10 !max-w-[220px] !text-[11px]">{LINES[n % LINES.length]}</p>
      </div>
    </ComicCell>
  );
}

function Panel({ j, i, at }: { j: JourneyItem; i: number; at: number }) {
  const [n, setN] = useState(0);
  const hatch = i % 2 ? 'url(#h-mid)' : 'url(#h-light)';
  const art = j.art ?? JOURNEY[at]?.art; // timelines saved in the admin before the drawings existed
  const Scene = art && SCENES[art];
  return (
    <ComicCell className={`${SIZE[j.size]} min-h-[290px]`} i={i}>
      <svg className="panel-inner absolute inset-[-14%_0] h-[128%] w-full opacity-30" aria-hidden><rect width="100%" height="100%" fill={hatch} /></svg>
      {Scene && (
        <button type="button" data-cursor="none" className={COVER} aria-label={`Play the scene: ${j.title}`} onClick={() => setN(n + 1)}>
          <svg viewBox="0 0 200 160" className={`hobby-art absolute right-[3%] top-[4%] overflow-visible ${j.size === 'wide' ? 'w-[45%] md:h-[88%] md:w-[43%]' : 'w-[45%] md:w-[40%]'}`} aria-hidden><Scene n={n} /></svg>
        </button>
      )}
      <div className="pointer-events-none relative z-10 flex h-full min-h-[286px] flex-col justify-between gap-6 p-5 md:p-6">
        <div className="flex min-h-[40vw] flex-col items-start gap-2 md:min-h-[140px]">
          <span className="f-serif font-black text-[clamp(3rem,5.4vw,5.2rem)] leading-none outline-text">{j.year}</span>
          <span className="t-label bg-[var(--paper)] border border-[var(--ink)] px-2 py-1">{j.org}</span>
        </div>
        <div className={`caption !max-w-[420px] self-start ${j.size === 'wide' ? 'md:!max-w-[min(420px,52%)]' : ''}`}>
          <span className="block f-serif !normal-case !tracking-normal text-xl font-black mb-1">{j.title}</span>
          {j.text}
        </div>
      </div>
    </ComicCell>
  );
}
