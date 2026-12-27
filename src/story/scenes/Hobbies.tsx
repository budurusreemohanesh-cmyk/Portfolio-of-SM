import { useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion, useAnimationFrame, useInView, useReducedMotion } from 'framer-motion';
import { Backdrop } from '../art';
import { CYAN, DARK, PEN as L, PHONE, RED, SUN, popIn, type Hobby } from '../content';
import { useContent } from '../store';
import { ChapterMark, Pop, Reveal } from '../ui';
import { Triumph } from '../ride';
import { Photos } from './Photos';

const EASE = [0.2, 0.7, 0.2, 1] as const;

type ToyProps = { setHud: (s: string) => void };
const TOYS: Record<Hobby['art'], { hint: string; Toy: (p: ToyProps) => ReactNode }> = {
  ride: { hint: 'Press to ride', Toy: Ride },
  content: { hint: 'Press to post', Toy: Post },
  explore: { hint: 'Press to travel', Toy: Travel },
};
const BTN = 'relative mt-6 block w-full select-none [-webkit-tap-highlight-color:transparent]';

/* ───────── Riding: cruises on its own; press it and it becomes a tiny hop-the-rocks ride ───────── */
const TILE = 9 / Math.cos((35 * Math.PI) / 180); // horizontal repeat of the #h-light hatch
const SMALL = 0.38;                              // bike size while playing
const ROCKS = ['rock', 'cone', 'rock'] as const;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const newRide = () => ({
  dist: 0, h: 0, vy: 0, throttle: 0.35, want: 0.35, key: 0, chai: 0,
  rocks: ROCKS.map((_, i) => ({ x: 420 + i * 190 })),
  cups: ROCKS.map((_, i) => ({ x: 325 + i * 190, y: 108, got: false })),
});

function Ride({ setHud }: ToyProps) {
  const btn = useRef<HTMLButtonElement>(null);
  const parts = useRef<Record<string, Element> | null>(null); // the moving groups, by data-p
  const [phase, setPhase] = useState<'idle' | 'play' | 'over'>('idle');
  const seen = useInView(btn, { amount: 0.25 });
  const reduced = useReducedMotion();
  const sim = useRef({ ...newRide(), z: 1, x: 121, tilt: 0, spin: 0, road: 0, best: 0, cool: 0, touchX: null as number | null, moved: false });

  const start = () => {
    if (phase === 'play' || sim.current.cool > 0) return; // a late hop shouldn't restart
    Object.assign(sim.current, newRide());
    setPhase('play');
    setHud('0.00 km');
  };
  const hop = () => { const s = sim.current; if (s.h === 0) s.vy = 140; };

  useAnimationFrame((time, delta) => {
    const s = sim.current, dt = Math.min(delta, 40) / 1000, t = time / 1000, playing = phase === 'play';
    if (!seen && phase !== 'idle') { setPhase('idle'); setHud(''); } // scrolling away parks the bike
    if (!seen || !btn.current || (reduced && phase === 'idle' && s.z > 0.999)) return;

    const el = (parts.current ??= Object.fromEntries([...btn.current.querySelectorAll('[data-p]')].map((n) => [n.getAttribute('data-p'), n])));
    s.cool -= dt;

    const small = phase !== 'idle';
    s.z += ((small ? SMALL : 1) - s.z) * Math.min(1, dt * 7);
    if (Math.abs(s.z - 1) < 0.001) s.z = 1;
    s.want = clamp(s.want + s.key * dt * 1.6, 0, 1);
    s.throttle += (s.want - s.throttle) * Math.min(1, dt * 6);

    const speed = playing ? (90 + s.throttle * 70) * (1 + Math.min(0.3, s.dist / 8000)) : phase === 'idle' && !reduced ? 60 : 0;
    const goalX = small ? 55 + s.throttle * 60 : 121 + (reduced ? 0 : Math.sin(t * 0.9) * 13);
    s.x += (goalX - s.x) * Math.min(1, dt * 6);
    s.road += speed * dt;
    s.spin += (speed * dt * 57.3) / (26 * s.z);

    if (small) {
      s.vy -= 330 * dt;
      s.h = Math.max(0, s.h + s.vy * dt);
      if (s.h === 0) s.vy = 0;
    } else s.h = 0;

    if (playing) {
      s.dist += speed * dt;
      let crashed = false;
      s.rocks.forEach((r, i) => {
        r.x -= speed * dt;
        s.cups[i].x -= speed * dt;
        if (r.x < -20) {
          const gap = speed * (1.25 + Math.random() * 0.8); // in seconds of road, so there is always time to land
          r.x = Math.max(260, Math.max(...s.rocks.map((o) => o.x)) + gap);
          s.cups[i] = Math.random() < 0.5 ? { x: r.x, y: 82, got: false } : { x: r.x - gap / 2, y: 108, got: false };
        }
        if (Math.abs(r.x - s.x) < 22 && s.h < (ROCKS[i] === 'cone' ? 9 : 6)) crashed = true;
        const c = s.cups[i];
        if (!c.got && Math.abs(c.x - s.x) < 26 && c.y > 92 - s.h && c.y < 126 - s.h) { c.got = true; s.chai += 1; }
      });
      const km = s.dist / 1000;
      if (crashed) {
        s.best = Math.max(s.best, km);
        s.cool = 0.5;
        s.vy = 60;
        setPhase('over');
        setHud(`${km.toFixed(2)} km · best ${s.best.toFixed(2)}`);
      } else setHud(`${km.toFixed(2)} km${s.chai ? ` · ${s.chai} chai` : ''}`);
    }

    const lean = phase === 'over' ? -20 : small ? clamp(-s.vy * 0.09, -13, 10) * (s.h > 0 ? 1 : 0) : reduced ? 0 : Math.sin(t * 1.8) * 0.8;
    s.tilt += (lean - s.tilt) * Math.min(1, dt * 14);
    const bob = speed && s.h === 0 ? Math.sin(t * 24) * 0.5 : 0;

    const put = (k: string, v: string) => el[k].setAttribute('transform', v);
    put('bike', `translate(${s.x} ${124 - s.h + bob}) rotate(${s.tilt}) scale(${s.z}) translate(-121 -124)`);
    put('w0', `rotate(${s.spin % 360})`);
    put('w1', `rotate(${s.spin % 360})`);
    put('wind', `translate(${-(s.road * 0.4) % 14} 0)`);
    put('ground', `translate(${-(s.road % TILE)} 0)`);
    put('hills', `translate(${-((s.road * 0.2) % 240)} 0)`);
    s.rocks.forEach((r, i) => put(`rock${i}`, `translate(${r.x} 122)`));
    s.cups.forEach((c, i) => put(`cup${i}`, `translate(${c.got ? -99 : c.x} ${c.y})`));
    const out = String(clamp((1 - s.z) / (1 - SMALL), 0, 1)); // rider and scenery arrive as the view pulls back
    el.rider.setAttribute('opacity', out);
    el.world.setAttribute('opacity', out);
  });

  const onKeyDown = (e: KeyboardEvent) => {
    if (phase !== 'play') return;
    const s = sim.current;
    if ([' ', 'Enter', 'ArrowUp'].includes(e.key)) { if (!e.repeat) hop(); }
    else if (e.key === 'ArrowRight') s.key = 1;
    else if (e.key === 'ArrowLeft') s.key = -1;
    else if (e.key === 'Escape') { setPhase('idle'); setHud(''); }
    else return;
    e.preventDefault();
  };
  const onPointerDown = (e: PointerEvent) => {
    const s = sim.current;
    s.touchX = e.clientX;
    s.moved = false;
    if (phase === 'play' && e.pointerType === 'mouse') hop();
  };
  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const s = sim.current;
    if (phase !== 'play') return;
    if (e.pointerType === 'mouse') {
      const r = e.currentTarget.getBoundingClientRect();
      s.want = clamp((e.clientX - r.left) / r.width, 0, 1);
    } else if (s.touchX !== null) {
      const dx = e.clientX - s.touchX;
      if (Math.abs(dx) > 6 || s.moved) { s.moved = true; s.want = clamp(s.want + dx / 130, 0, 1); s.touchX = e.clientX; }
    }
  };

  return (
    <button
      ref={btn} type="button" className={BTN} style={{ touchAction: 'pan-y' }}
      aria-label={phase === 'play' ? 'Riding. Space to hop, left and right arrows for speed, Escape to stop.' : 'Ride the bike: a small hop-over-the-rocks game'}
      onClick={start} onKeyDown={onKeyDown}
      onKeyUp={(e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') sim.current.key = 0; }}
      onBlur={() => { sim.current.key = 0; }}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove}
      onPointerUp={(e) => { if (phase === 'play' && e.pointerType !== 'mouse' && !sim.current.moved) hop(); sim.current.touchX = null; }}
      onPointerCancel={() => { sim.current.touchX = null; }}
    >
      <svg viewBox="0 0 240 140" className="hobby-art w-full" aria-hidden>
        <g data-p="world" opacity="0">
          <g data-p="hills">
            <path d="M0,122 V104 L20,100 L34,84 L92,82 L108,98 L132,102 L148,76 L214,74 L230,96 L240,100 L260,100 L274,84 L332,82 L348,98 L372,102 L388,76 L454,74 L470,96 L480,100 V122Z" fill="url(#h-light)" {...L} strokeWidth={1.4} opacity="0.5" />
          </g>
          {ROCKS.map((k, i) => (
            <g key={i}>
              <g data-p={`rock${i}`} transform="translate(300 122)">
                {k === 'cone'
                  ? <><path d="M-5,0 L-1.5,-12 L1.5,-12 L5,0Z" fill={RED} {...L} strokeWidth={1.4} /><path d="M-3.4,-5 L3.4,-5" {...L} strokeWidth={2} /></>
                  : <path d="M-8,0 L-6,-6 L-1,-9 L5,-6 L8,0Z" fill={CYAN} {...L} strokeWidth={1.4} />}
              </g>
              <g data-p={`cup${i}`} transform="translate(300 108)">
                <path d="M-4.5,-4 L4.5,-4 L3,6 L-3,6Z" fill={SUN} {...L} strokeWidth={1.4} />
                <path d="M-1.5,-7 Q-3.5,-9.5 -1.5,-12 M2,-7 Q0,-9.5 2,-12" fill="none" {...L} strokeWidth={1} />
              </g>
            </g>
          ))}
        </g>

        <line x1="0" y1="122" x2="240" y2="122" {...L} />
        <g data-p="ground"><rect x="0" y="123" width="254" height="17" fill="url(#h-light)" opacity="0.5" /></g>

        <g data-p="bike">
          <g data-p="wind">
            {[64, 78, 92].map((y, i) => <line key={y} x1={8 + i * 6} y1={y} x2={34 + i * 4} y2={y} {...L} strokeWidth={2} opacity={0.6} />)}
          </g>
          <g transform="translate(20.7 14.2) scale(0.25)"><Triumph wheel={(i) => ({ 'data-p': `w${i}` })} rider={<g data-p="rider" opacity="0"><Rider /></g>} /></g>
        </g>

        {phase === 'over' && (
          <motion.g initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: -6 }} transition={{ type: 'spring', stiffness: 420, damping: 16 }}>
            <path d="M150,8 L161,20 L178,10 L178,25 L200,24 L188,37 L204,48 L184,50 L184,66 L168,55 L154,68 L149,53 L128,56 L139,42 L124,30 L143,28Z" fill={SUN} stroke="#12100e" strokeWidth="2" />
            <text x="164" y="44" textAnchor="middle" fill="#12100e" className="f-serif" fontWeight="900" fontStyle="italic" fontSize="17">Thud!</text>
          </motion.g>
        )}
      </svg>
      {/* outside the svg so the misprint plates don't smear it */}
      {phase !== 'idle' && (
        <motion.span
          key={phase} className="absolute left-0 top-0 text-left text-[12px] font-semibold leading-snug"
          initial={{ opacity: 1 }} animate={{ opacity: phase === 'play' ? 0 : 1 }} transition={{ delay: 3.4, duration: 0.5 }}
        >
          {phase === 'over' ? 'Press to ride again' : <>Tap or space to hop the rocks<br />Slide or ← → for speed</>}
        </motion.span>
      )}
    </button>
  );
}

/** Him, in the bike's own coordinates, dressed as in the photo at the gate: tie-dye hoodie, white pants, clogs, red and black helmet. */
function Rider() {
  const o = { stroke: DARK, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const;
  return <>
    <path d="M250,150 L392,196 L352,300 L346,366" {...o} strokeWidth="74" /><path d="M250,150 L392,196 L352,300 L346,358" {...o} stroke="#ece6da" strokeWidth="60" /><path d="M280,170 L384,204 M362,232 L338,310" {...o} stroke="#c9c1b1" strokeWidth="5" />
    <path d="M318,388 Q312,362 342,360 Q368,360 398,372 Q408,384 398,392 H322Z" fill="#d8c9a8" stroke={DARK} strokeWidth="8" strokeLinejoin="round" />
    <path d="M214,160 Q220,60 300,10 Q352,-8 368,34 Q360,110 306,166Z" fill="#5d4d8a" stroke={DARK} strokeWidth="9" strokeLinejoin="round" />
    <path d="M300,92 L240,66 M300,92 L232,112 M300,92 L250,150 M300,92 L296,156 M300,92 L336,130 M300,92 L352,72 M300,92 L322,24 M300,92 L276,34" {...o} stroke="#3a2f5e" strokeWidth="9" /><path d="M292,14 Q318,34 356,20" {...o} stroke="#7a69ad" strokeWidth="9" />
    <path d="M330,40 L412,96 L486,94" {...o} strokeWidth="50" /><path d="M330,40 L412,96 L468,95" {...o} stroke="#5d4d8a" strokeWidth="36" /><path d="M352,46 L366,72 M384,68 L392,94 M426,82 L424,110" {...o} stroke="#3a2f5e" strokeWidth="8" /><path d="M474,94 h14" {...o} stroke="#7d4f35" strokeWidth="30" />
    <path d="M300,-28 Q300,-98 366,-100 Q430,-98 432,-34 L428,2 Q390,18 334,12 Q302,4 300,-28Z" fill="#1c1b20" stroke={DARK} strokeWidth="9" /><path d="M322,-84 Q360,-104 410,-86 L392,-60 L350,-56 L330,-30 L308,-34 Q306,-66 322,-84Z" fill="#d5251f" /><path d="M392,-60 L350,-56 L330,-30 M334,-90 Q352,-76 350,-56" {...o} stroke="#f1eada" strokeWidth="6" /><path d="M372,-48 L431,-44 L430,-14 L382,-10 Q364,-30 372,-48Z" fill="#4d525c" stroke={DARK} strokeWidth="6" strokeLinejoin="round" /><path d="M384,-40 L420,-37" {...o} stroke="#b9c2cf" strokeWidth="5" />
  </>;
}

/* ───────── Making content: every press posts the next reel ───────── */
const REELS = [
  <><rect x="99" y="24" width="52" height="80" fill={RED} /><circle className="hob-pulse" cx="125" cy="62" r="16" fill={SUN} {...L} /><path d="M120,54 L133,62 L120,70Z" fill="#12100e" /></>,
  <><rect x="99" y="24" width="52" height="80" fill={CYAN} /><circle cx="137" cy="44" r="8" fill={SUN} {...L} strokeWidth={1.6} /><path d="M95,104 L114,66 L126,84 L138,70 L156,104Z" fill={DARK} {...L} strokeWidth={1.6} /></>,
  <><rect x="99" y="24" width="52" height="80" fill={SUN} /><circle cx="125" cy="66" r="17" fill={DARK} {...L} strokeWidth={4} /><path d="M108,66 L142,66 M125,49 L125,83 M113,54 L137,78 M137,54 L113,78" {...L} strokeWidth={1.2} /></>,
];
const HEART = 'M0,5 C-9,-2 -5,-9 0,-4 C5,-9 9,-2 0,5Z';

function Post({ setHud }: ToyProps) {
  const clip = useId();
  const [n, setN] = useState(0);
  const likes = useRef(0);
  const post = () => {
    likes.current += 40 + Math.floor(Math.random() * 160);
    setN(n + 1);
    setHud(`${n + 1} ${n ? 'posts' : 'post'} · ${likes.current} likes`);
  };
  return (
    <button type="button" className={BTN} onClick={post} aria-label="Post a reel">
      <svg viewBox="0 0 240 140" className="hobby-art w-full" aria-hidden>
        <clipPath id={clip}><rect x="99" y="24" width="52" height="80" /></clipPath>
        <g className="hob-sway"><rect x="34" y="30" width="66" height="96" rx="6" fill="url(#h-light)" {...L} transform="rotate(-10 67 78)" /></g>
        <g className="hob-sway hob-late"><rect x="52" y="22" width="66" height="96" rx="6" fill={DARK} {...L} transform="rotate(-4 85 70)" /></g>
        <rect x="92" y="14" width="66" height="112" rx="9" fill={DARK} {...L} />
        <g clipPath={`url(#${clip})`}>
          <AnimatePresence initial={false}>
            <motion.g key={n} initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: -80 }} transition={{ duration: 0.45, ease: EASE }}>{REELS[n % REELS.length]}</motion.g>
          </AnimatePresence>
        </g>
        <rect x="99" y="24" width="52" height="80" fill="none" {...L} strokeWidth={1.6} />
        <circle cx="106" cy="31" r="3" fill={SUN} />
        <line x1="116" y1="115" x2="134" y2="115" {...L} />

        {n > 0 && <motion.circle key={`flash${n}`} cx="196" cy="52" r="26" fill={SUN} initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.6 }} />}
        <circle cx="196" cy="52" r="26" fill="none" {...L} strokeWidth={6} stroke={SUN} />
        <circle cx="196" cy="52" r="26" fill="none" {...L} strokeWidth={1.4} />
        <path d="M196,78 L196,104 M196,104 L178,128 M196,104 L214,128 M196,104 L196,128" {...L} />
        <motion.path key={`up${n}`} d="M10,112 L24,96 L36,104 L54,82 L46,82 M54,82 L54,90" fill="none" {...L} stroke={CYAN} strokeWidth={3} initial={n ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />

        {n > 0 && [0, 1, 2, 3, 4].map((i) => (
          <motion.g key={`${n}-${i}`} initial={{ x: 125, y: 70, opacity: 1 }} animate={{ x: 97 + i * 14, y: 6 - (i % 2) * 14, opacity: 0 }} transition={{ duration: 1.1 + i * 0.12, ease: 'easeOut', opacity: { delay: 0.6, duration: 0.5 } }}>
            <path d={HEART} fill={i % 2 ? RED : SUN} {...L} strokeWidth={1.2} />
          </motion.g>
        ))}
      </svg>
    </button>
  );
}

/* ───────── Exploring: every press sends the pin to the next stop while the day goes by ───────── */
const ROAD = 'M96,140 C110,118 150,116 140,100 C132,88 112,94 118,82';
const STOPS = [
  { name: '', pin: [186, 62, 1], sun: [58, 34] },
  { name: 'Back road', pin: [140, 100, 0.7], sun: [98, 18] },
  { name: 'New town', pin: [214, 98, 0.7], sun: [222, 62] },
  { name: 'The top, by night', pin: [184, 42, 0.7], sun: [226, 124] },
];

function Travel({ setHud }: ToyProps) {
  const [at, setAt] = useState(0);
  const { pin: [x, y, scale], sun } = STOPS[at];
  const night = at === 3;
  const go = () => { const next = (at + 1) % STOPS.length; setAt(next); setHud(STOPS[next].name); };
  const slow = { duration: 1, ease: EASE };
  return (
    <button type="button" className={BTN} onClick={go} aria-label="Travel to the next place">
      <svg viewBox="0 0 240 140" className="hobby-art w-full overflow-visible" aria-hidden>
        <motion.g initial={false} animate={{ opacity: night ? 1 : 0 }} transition={{ duration: 0.8 }}>
          {[[20, 20], [92, 12], [108, 40], [176, 14], [214, 34], [30, 58]].map(([sx, sy], i) => <path key={i} d={`M${sx - 3},${sy} L${sx + 3},${sy} M${sx},${sy - 3} L${sx},${sy + 3}`} {...L} strokeWidth={1.3} />)}
          <path d="M62,18 A14,14 0 1 0 72,40 A12,12 0 0 1 62,18Z" fill="var(--ink)" />
        </motion.g>
        <motion.circle r="14" fill={SUN} {...L} initial={false} animate={{ cx: sun[0], cy: sun[1], opacity: night ? 0 : 1 }} transition={slow} />
        <path d="M0,100 L26,92 L40,64 L104,59 L120,82 L140,86 L152,46 L212,41 L226,68 L240,72 V140 H0Z" fill={DARK} />
        <path d="M0,100 L26,92 L40,64 L104,59 L120,82 L140,86 L152,46 L212,41 L226,68 L240,72 V140 H0Z" fill="url(#h-mid)" {...L} />
        <path d="M46,68 v12 M56,66 v17 M66,66 v11 M77,65 v16 M88,64 v12 M97,64 v15 M158,50 v14 M168,49 v20 M178,48 v13 M189,47 v19 M200,46 v13 M209,46 v16" {...L} strokeWidth={1.8} />
        <path d={ROAD} fill={DARK} {...L} strokeWidth={14} />
        <path d={ROAD} fill="none" stroke={DARK} strokeWidth={9} strokeLinecap="round" />
        <path className="hob-road" d={ROAD} fill="none" stroke={SUN} strokeWidth={1.6} strokeDasharray="5 6" />
        <motion.g initial={false} animate={{ opacity: at >= 2 ? 1 : 0, y: at >= 2 ? 0 : 10 }} transition={slow}>
          <path d="M188,126 L188,112 L196,105 L204,112 L204,126Z M204,126 L204,106 L218,106 L218,126Z M218,126 L218,115 L225,109 L232,115 L232,126Z" fill={DARK} {...L} strokeWidth={1.8} />
          <path d="M193,115 h5 v5 h-5Z M208,110 h2.5 v4 h-2.5Z M212.5,110 h2.5 v4 h-2.5Z M208,117 h2.5 v4 h-2.5Z M222,117 h5 v4 h-5Z" fill={SUN} />
        </motion.g>

        <motion.g initial={false} animate={{ x, y }} transition={{ duration: 0.8, ease: EASE }}>
          <motion.g key={at} initial={{ y: 0 }} animate={at ? { y: [0, -20, 0] } : { y: 0 }} transition={{ duration: 0.8, times: [0, 0.4, 1] }}>
            <g transform={`scale(${scale})`}>
              <ellipse cx="0" cy="4" rx="10" ry="3" fill="none" {...L} strokeWidth={1.4} />
              <g className="hob-bob">
                <path d="M0,0 C-14,0 -20,-12 -20,-20 A20,20 0 0 1 20,-20 C20,-12 14,0 0,0Z" fill={RED} {...L} />
                <circle cx="0" cy="-22" r="6" fill={DARK} {...L} strokeWidth={1.6} />
              </g>
            </g>
          </motion.g>
        </motion.g>
      </svg>
    </button>
  );
}

/* ───────── Ch.6 — Off the clock: hobbies as three printed cards you can play with ───────── */
export function Hobbies() {
  const root = useRef<HTMLElement>(null);
  const HOBBIES = useContent((s) => s.hobbies);
  useGSAP(() => {
    gsap.matchMedia().add(PHONE, () => popIn(root.current!.querySelectorAll('.hobby'), { rotate: -4 }));
  }, { scope: root });

  return (
    <section id="hobbies" ref={root} className="isolate relative overflow-hidden bg-[var(--paper)] px-5 py-28 md:px-10 md:py-40">
      <Backdrop tone="night" />
      <div className="mx-auto max-w-7xl">
        <Reveal><ChapterMark km={5} name="OFF WORK" /></Reveal>
        <Reveal delay={0.1}><h2 className="f-serif leading-[0.85] text-[clamp(3rem,8vw,8rem)] mt-4"><Pop>Away from</Pop><br /><Pop>the laptop</Pop></h2></Reveal>

        <Photos />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {HOBBIES.map((h, i) => <Card key={i} {...h} i={i} />)}
        </div>

      </div>
    </section>
  );
}

function Card({ art, title, text, i }: Hobby & { i: number }) {
  const { hint, Toy } = TOYS[art];
  const [hud, setHud] = useState('');
  return (
    <motion.article
      className="hobby panel flex min-h-[340px] flex-col justify-between bg-[#141210] p-7"
      style={{ rotate: i % 2 ? 0.8 : -0.8 }}
      initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
    >
      <div className="flex h-12 items-start justify-between gap-3">
        <span className={`t-label tabular-nums ${hud ? 'text-[var(--sun)]' : 'border border-[var(--ink)] px-2 py-1'}`}>{hud || hint}</span>
        <span className="f-serif font-black text-5xl leading-none outline-text">{String(i + 1).padStart(2, '0')}</span>
      </div>
      <Toy setHud={setHud} />
      <div className="caption !max-w-none mt-6">
        <span className="block f-serif !normal-case !tracking-normal text-2xl font-black mb-1">{title}</span>
        {text}
      </div>
    </motion.article>
  );
}
