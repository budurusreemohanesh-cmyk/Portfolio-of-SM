import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, animate, motion, useAnimationFrame, useInView, useReducedMotion } from 'framer-motion';
import { Backdrop } from '../art';
import { PHONE, ROLL, popIn, type Hobby } from '../content';
import { along, cliff, ghat, hand, n1, ridge, scrub, under } from '../land';
import { useContent } from '../store';
import { ChapterMark, Pop, Reveal } from '../ui';
import { Palm, Triumph } from '../ride';
import { Photos } from './Photos';

const EASE = [0.2, 0.7, 0.2, 1] as const;
const CREAM = '#f1eada', DARK = '#12100e', SUN = '#ffd23f', RED = '#e8322b';
const BTN = 'absolute inset-0 block h-full w-full select-none overflow-hidden text-left outline-offset-[-6px] [-webkit-tap-highlight-color:transparent]';
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The words painted on a picture: what it is, a line about it, and what the picture is doing right now. */
function Words({ title, text, say, ink = CREAM, className = '' }: Pick<Hobby, 'title' | 'text'> & { say: string; ink?: string; className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 z-10 p-5 transition-colors duration-700 lg:p-8 ${className}`} style={{ color: ink }}>
      <h3 className="f-serif text-[clamp(1.9rem,8.9vw,2.3rem)] lg:text-[clamp(2.3rem,4.6vw,4.4rem)] leading-[0.95]">{title}</h3>
      <p className="f-hand mt-2 max-w-[23em] text-[clamp(14px,4.15vw,17px)] leading-snug lg:text-[20px]">{text}</p>
      <span className="t-label mt-3 inline-block tabular-nums" style={{ color: ink === CREAM ? SUN : ink }}>{say}</span>
    </div>
  );
}

/* ───────── Riding: a wet road after the rain. He rides on by himself; press and it becomes a small hop-the-rocks game.
   One unit is --u wide. The bike's sheet is 480 × 300 with the tyres on y = 272; a phone sees the left 240 of it.
   Every strip of land repeats after 600, is drawn twice, and slides by a share of its own width, so only the bike repaints. ───────── */
const GROUND = 272, TILE = 600;
const BIG = 0.145, SMALL = 0.1; // bike size while cruising, and while playing
const ROCKS = ['rock', 'cone', 'rock'] as const;
const DROPS = 26;
const FAR = ridge([[0, 168], [60, 160], [96, 138], [250, 132], [286, 150], [360, 164], [420, 158], [452, 142], [540, 138], [572, 156], [600, 168]], 9, 19);
const FAR_ROCK = [cliff(FAR, 92, 262, 24, 5), cliff(FAR, 446, 552, 20, 8)];
const NEAR = ridge([[0, 218], [90, 206], [190, 212], [300, 198], [410, 210], [510, 202], [600, 218]], 8, 31);
const NEAR_SCRUB = scrub(NEAR, 6, 590, 4, 46, 210, 23);
const VERGE = (() => { const r = hand(61); let d = ''; for (let i = 0; i < 150; i++) { const x = r() * TILE, h = 3 + r() * 6; d += `M${n1(x)},259q${n1(r() * 2 - 1)},${n1(-h * 0.6)} ${n1(r() * 5 - 2.5)},${n1(-h)}`; } return d; })();

/** One strip of land, drawn twice so it can slide for ever. */
function Strip({ p, children }: { p: string; children: ReactNode }) {
  return (
    <svg data-p={p} viewBox="0 0 1200 300" className="absolute bottom-0 left-0 max-w-none will-change-transform" style={{ width: 'calc(var(--u) * 1200)', height: 'calc(var(--u) * 300)' }} aria-hidden>
      {children}<g transform={`translate(${TILE} 0)`}>{children}</g>
    </svg>
  );
}

const newRide = () => ({
  dist: 0, h: 0, vy: 0, throttle: 0.35, want: 0.35, key: 0, chai: 0,
  rocks: ROCKS.map((_, i) => ({ x: 560 + i * 230 })),
  cups: ROCKS.map((_, i) => ({ x: 445 + i * 230, up: 14, got: false })),
});

function Ride({ title, text }: Hobby) {
  const btn = useRef<HTMLButtonElement>(null);
  const parts = useRef<Record<string, SVGElement> | null>(null); // the moving pieces, by data-p
  const [phase, setPhase] = useState<'idle' | 'play' | 'over'>('idle');
  const [hud, setHud] = useState('');
  const seen = useInView(btn, { amount: 0.25 });
  const reduced = useReducedMotion();
  const sim = useRef({ ...newRide(), z: BIG, x: 130, tilt: 0, spin: 0, road: 0, best: 0, cool: 0, last: '', touchX: null as number | null, moved: false, next: 0, drops: Array.from({ length: DROPS }, () => ({ x: 0, y: 0, vx: 0, vy: 0, life: 0 })) });

  const start = () => {
    if (phase === 'play' || sim.current.cool > 0) return; // a late hop shouldn't restart
    Object.assign(sim.current, newRide());
    setPhase('play');
  };
  const hop = () => { const s = sim.current; if (s.h === 0) s.vy = 165; };

  useAnimationFrame((time, delta) => {
    const s = sim.current, dt = Math.min(delta, 40) / 1000, t = time / 1000, playing = phase === 'play', idle = phase === 'idle';
    if (!seen && !idle) setPhase('idle'); // scrolling away parks the game
    if (!seen || !btn.current) return;
    const el = (parts.current ??= Object.fromEntries([...btn.current.querySelectorAll<SVGElement>('[data-p]')].map((n) => [n.dataset.p!, n])));
    const wide = btn.current.clientWidth > btn.current.clientHeight * 1.4;
    s.cool -= dt;

    s.z += ((idle ? BIG : SMALL) - s.z) * Math.min(1, dt * 7);
    s.want = clamp(s.want + s.key * dt * 1.6, 0, 1);
    s.throttle += (s.want - s.throttle) * Math.min(1, dt * 6);
    const speed = playing ? (112 + s.throttle * 78) * (1 + Math.min(0.3, s.dist / 8000)) : idle && !reduced ? 120 : 0;
    const goalX = idle ? (wide ? 292 : 126) + (reduced ? 0 : Math.sin(t * 0.7) * (wide ? 22 : 8)) : (wide ? 76 : 44) + s.throttle * (wide ? 130 : 46);
    s.x += (goalX - s.x) * Math.min(1, dt * (idle ? 2.4 : 6));
    s.road += speed * dt;
    s.spin += (speed * dt * 57.3) / (103 * s.z);
    const wasUp = s.h > 0;
    s.vy -= 330 * dt;
    s.h = Math.max(0, s.h + s.vy * dt);
    if (s.h === 0) s.vy = 0;

    // water thrown up by the back tyre, and a splash on every landing
    const splash = (n: number, x: number, vx: number, up: number) => { for (let i = 0; i < n; i++) { s.drops[s.next] = { x: x + Math.random() * 6 - 3, y: GROUND - 1, vx: vx - Math.random() * 60, vy: -up * (0.35 + Math.random() * 0.65), life: 1 }; s.next = (s.next + 1) % DROPS; } };
    const back = s.x - 236 * s.z;
    if (speed && s.h === 0 && Math.random() < dt * 34) splash(1, back, -speed * 0.35, 62);
    if (wasUp && s.h === 0 && speed) { splash(6, back, -speed * 0.2, 80); splash(5, s.x + 236 * s.z, 30, 60); }

    if (playing) {
      s.dist += speed * dt;
      let crashed = false;
      s.rocks.forEach((r, i) => {
        r.x -= speed * dt;
        s.cups[i].x -= speed * dt;
        if (r.x < -20) {
          const gap = speed * (1.3 + Math.random() * 0.8); // in seconds of road, so there is always time to land
          r.x = Math.max(wide ? 500 : 260, Math.max(...s.rocks.map((o) => o.x)) + gap);
          s.cups[i] = Math.random() < 0.5 ? { x: r.x, up: 52, got: false } : { x: r.x - gap / 2, up: 14, got: false };
        }
        if (Math.abs(r.x - s.x) < 24 && s.h < (ROCKS[i] === 'cone' ? 9 : 6)) crashed = true;
        const c = s.cups[i];
        if (!c.got && Math.abs(c.x - s.x) < 28 && c.up > s.h - 6 && c.up < s.h + 36) { c.got = true; s.chai += 1; }
      });
      const km = s.dist / 1000;
      if (crashed) {
        s.best = Math.max(s.best, km);
        s.cool = 0.5;
        s.vy = 70;
        setPhase('over');
        setHud((s.last = `Thud. ${km.toFixed(2)} km, best ${s.best.toFixed(2)}. Press to ride again`));
      } else { const say = `${km.toFixed(2)} km${s.chai ? ` · ${s.chai} chai` : ''}`; if (say !== s.last) setHud((s.last = say)); }
    }

    const lean = phase === 'over' ? -20 : s.h > 0 ? clamp(-s.vy * 0.08, -13, 10) : reduced ? 0 : Math.sin(t * 1.8) * 0.8;
    s.tilt += (lean - s.tilt) * Math.min(1, dt * 14);
    const bob = speed && s.h === 0 ? Math.sin(t * 24) * 0.45 : 0;

    const put = (k: string, v: string) => el[k].setAttribute('transform', v);
    put('bike', `translate(${s.x} ${GROUND - s.h + bob}) rotate(${s.tilt}) scale(${s.z}) translate(-401 -439)`);
    put('w0', `rotate(${s.spin % 360})`);
    put('w1', `rotate(${s.spin % 360})`);
    for (const [k, share] of [['far', 0.05], ['near', 0.28], ['verge', 1]] as const) el[k].style.transform = `translate3d(${(-((s.road * share) % TILE) / 1200) * 100}%,0,0)`;
    s.rocks.forEach((r, i) => put(`rock${i}`, `translate(${idle ? -99 : r.x} ${GROUND})`));
    s.cups.forEach((c, i) => put(`cup${i}`, `translate(${idle || c.got ? -99 : c.x} ${GROUND - c.up})`));
    s.drops.forEach((d, i) => {
      if (d.life <= 0) return;
      d.vy += 190 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.life = d.y > GROUND + 3 ? 0 : d.life - dt * 0.9;
      const c = el[`drop${i}`]; c.setAttribute('cx', n1(d.x) + ''); c.setAttribute('cy', n1(d.y) + ''); c.setAttribute('opacity', d.life > 0 ? '0.85' : '0');
    });
  });

  const onKeyDown = (e: KeyboardEvent) => {
    if (phase !== 'play') return;
    const s = sim.current;
    if ([' ', 'Enter', 'ArrowUp'].includes(e.key)) { if (!e.repeat) hop(); }
    else if (e.key === 'ArrowRight') s.key = 1;
    else if (e.key === 'ArrowLeft') s.key = -1;
    else if (e.key === 'Escape') setPhase('idle');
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

  return <>
    <Words title={title} text={text} say={phase === 'idle' ? 'Press the road to ride' : hud} />
    {phase === 'play' && <motion.span className="t-label pointer-events-none absolute right-5 top-5 z-10 hidden text-right leading-snug md:right-8 md:top-8 md:block" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 4, duration: 0.5 }}>Click or space to hop the rocks<br />Move or ← → for speed</motion.span>}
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
      {/* the rain has just moved on: heavy cloud, one pale gap low over the hills */}
      <svg viewBox="0 0 480 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <rect width="480" height="300" fill="#13202a" /><path d="M0,96 Q90,84 190,98 T360,92 T480,100 V300 H0Z" fill="#1a2c37" /><path d="M0,132 Q110,120 220,134 T480,126 V300 H0Z" fill="#264049" /><path d="M150,172 Q260,112 480,98 V300 H150Z" fill="#44605f" /><path d="M210,176 Q310,126 480,116 V300 H210Z" fill="#7f9384" /><path d="M262,178 Q350,140 480,131 V300 H262Z" fill="#d2c08c" />
      </svg>
      <Strip p="far"><path d={under(FAR, 300)} fill="#21363f" />{FAR_ROCK.map((c, i) => <g key={i}><path d={c.dark} fill="#192b33" /><path d={c.lit} fill="#34505a" /></g>)}<path d={along(FAR)} fill="none" stroke="#7d9896" strokeWidth="0.9" /></Strip>
      <Strip p="near">
        <path d={under(NEAR, 300)} fill="#14241f" /><path d={NEAR_SCRUB} fill="#0f1c18" stroke="#23392f" strokeWidth="0.6" />
        {([[70, 232, 0.42, 14], [92, 236, 0.32, -10], [246, 230, 0.38, -16], [388, 234, 0.46, 18], [410, 238, 0.34, 26], [540, 232, 0.36, -12]] as const).map(([x, y, s, lean]) => <Palm key={x} x={x} y={y} s={s} lean={lean} ink="#0a1412" />)}
        <path d="M296,240 v-13 l11,-8 11,8 v13Z M318,240 v-10 h15 v10Z" fill="#0a1412" /><path d="M303,229 h4 v5 h-4Z M322,233 h3 v3 h-3Z M327,233 h3 v3 h-3Z" fill={SUN} />
      </Strip>
      <Strip p="verge">
        <rect y="248" width="601" height="52" fill="#10191a" /><path d={VERGE} fill="none" stroke="#3d5a45" strokeWidth="1" strokeLinecap="round" />
        {Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${i * 60 + 12} 0)`}><path d="M0,261 V249 H20 V261Z" fill={i % 2 ? '#0c1214' : '#b9b2a2'} /><path d="M0,249 L3,246 H23 L20,249Z" fill={i % 2 ? '#33474d' : '#efe8d8'} /><path d="M20,249 L23,246 V258 L20,261Z" fill={i % 2 ? '#070b0c' : '#87816f'} /></g>)}
        <rect y="261" width="601" height="39" fill="#1f282d" />
        {/* standing water, with the gap in the sky lying in it */}
        <path d="M20,280 q40,-4 96,0 q30,4 -20,6 q-60,3 -84,-1 q-14,-3 8,-5Z M250,290 q60,-5 130,0 q24,4 -30,6 q-80,3 -106,-1 q-14,-3 6,-5Z M452,277 q34,-3 78,0 q18,3 -22,5 q-40,2 -62,-1 q-10,-2 6,-4Z" fill="#6f8886" opacity="0.55" /><path d="M44,281 h38 M276,291 h62 M470,278 h26" stroke="#c4cfb4" strokeWidth="1" strokeLinecap="round" />
        <path d="M0,264.5 H601" stroke="#e0a92e" strokeWidth="1.8" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 60 + 6},294 h30 l-3,3 h-30Z`} fill="#c9c3b2" opacity="0.8" />)}
      </Strip>
      <svg viewBox="0 0 480 300" className="absolute bottom-0 left-0 max-w-none overflow-visible" style={{ width: 'calc(var(--u) * 480)', height: 'calc(var(--u) * 300)' }} aria-hidden>
        <clipPath id="wet"><rect x="-20" y={GROUND + 1} width="560" height="30" /></clipPath>
        <g clipPath="url(#wet)" opacity="0.3"><use href="#rider-bike" transform={`translate(0 ${GROUND * 2}) scale(1 -1)`} /></g>
        {ROCKS.map((k, i) => (
          <g key={i}>
            <g data-p={`rock${i}`} transform="translate(-99 0)">{k === 'cone'
              ? <><path d="M-6,0 L-1.6,-13 H1.6 L6,0Z" fill={RED} stroke={DARK} strokeWidth="1" /><path d="M-3.9,-5 H3.9" stroke={CREAM} strokeWidth="2.4" /><path d="M-8,0 H8" stroke={DARK} strokeWidth="2" /></>
              : <><path d="M-9,0 L-7,-6 L-1,-10 L5,-7 L9,0Z" fill="#8b9490" stroke={DARK} strokeWidth="1" strokeLinejoin="round" /><path d="M-1,-10 L5,-7 L9,0 H2Z" fill="#5a6563" /></>}</g>
            <g data-p={`cup${i}`} transform="translate(-99 0)"><path d="M-4.5,-4 H4.5 L3,6 H-3Z" fill="#c98a3c" stroke={CREAM} strokeWidth="1.2" strokeLinejoin="round" /><path d="M-1.5,-7 Q-3.5,-9.5 -1.5,-12 M2,-7 Q0,-9.5 2,-12" fill="none" stroke={CREAM} strokeWidth="1" strokeLinecap="round" /></g>
          </g>
        ))}
        <g fill="#cfdcd6">{Array.from({ length: DROPS }, (_, i) => <circle key={i} data-p={`drop${i}`} r={0.7 + (i % 4) * 0.35} opacity="0" />)}</g>
        <g id="rider-bike"><g data-p="bike" transform={`translate(130 ${GROUND}) scale(${BIG}) translate(-401 -439)`}>
          <path d="M612,104 L5200,392 V1750 L612,162Z" fill="#fff0c2" opacity="0.1" /><path d="M612,112 L5200,700 V1500 L612,156Z" fill="#fff0c2" opacity="0.14" />
          <Triumph wheel={(i) => ({ 'data-p': `w${i}` })} rider={<Rider />} /><circle cx="606" cy="133" r="60" fill="#fff0c2" opacity="0.28" /><circle cx="140" cy="172" r="34" fill={RED} opacity="0.35" />
        </g></g>
      </svg>
      {!reduced && <span className="rain" aria-hidden />}
    </button>
  </>;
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

/* ───────── Making content: his own four steps, on the phone he would do them with. It runs by itself until pressed. ───────── */
const STEPS = ['Plan it', 'Shoot it', 'Edit it', 'Post it'] as const;
const roll = (i: number) => ROLL[i % ROLL.length] ?? { src: '', caption: '' };
const HEART = 'M0,5 C-9,-2 -5,-9 0,-4 C5,-9 9,-2 0,5Z';

function Shot({ i, className = '', style }: { i: number; className?: string; style?: CSSProperties }) {
  return <img src={roll(i).src} alt="" loading="lazy" className={`object-cover ${className}`} style={style} />;
}
function Plan() {
  return (
    <div className="f-hand absolute inset-0 bg-[#efe4c4] px-[8cqw] pt-[17cqw] text-[#12100e]" style={{ backgroundImage: 'repeating-linear-gradient(transparent 0 calc(13cqw - 1px), rgba(63,110,140,.35) calc(13cqw - 1px) 13cqw)' }}>
      <p className="text-[11cqw] font-bold leading-[13cqw]">Bike reel</p>
      {['start up, very close', 'back wheel, slow', 'the hills, wide', 'me, looking away'].map((l, i) => (
        <p key={l} className="relative pl-[11cqw] text-[8.4cqw] leading-[13cqw]">
          <svg viewBox="0 0 20 20" className="absolute left-0 top-[2.5cqw] w-[8cqw] overflow-visible" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2,3 L17,2 L18,17 L3,18Z" /><motion.path d="M5,10 L9,15 L20,-1" stroke="#c4281f" strokeWidth="3" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: 0.5 + i * 0.45, duration: 0.3 }} /></svg>{l}
        </p>
      ))}
      <motion.p className="mt-[5cqw] -rotate-3 text-[9cqw] font-bold text-[#c4281f]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3 }}>before the light goes!</motion.p>
    </div>
  );
}
function Shoot() {
  return (
    <div className="absolute inset-0 bg-black text-white">
      <motion.div className="absolute inset-0" initial={{ scale: 1.5, x: '9%' }} animate={{ scale: 1.12, x: '-3%' }} transition={{ duration: 4, ease: 'linear' }}><Shot i={1} className="h-full w-full" /></motion.div>
      <svg viewBox="0 0 90 180" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" stroke="#fff" strokeWidth="0.3" opacity="0.55"><path d="M30,0 V180 M60,0 V180 M0,60 H90 M0,120 H90" /></svg>
      <span className="f-mono absolute left-[8cqw] top-[17cqw] flex items-center gap-[2.5cqw] text-[7cqw] font-bold"><i className="lamp block h-[5cqw] w-[5cqw] rounded-full bg-[#ff3b30]" style={{ animationDuration: '1.4s' }} />REC</span>
      <motion.svg viewBox="0 0 40 40" className="absolute left-[30%] top-[42%] w-[36cqw]" fill="none" stroke={SUN} strokeWidth="1.6" initial={{ scale: 1.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.5, duration: 0.35 }}><path d="M2,10 V2 H10 M30,2 H38 V10 M38,30 V38 H30 M10,38 H2 V30" /></motion.svg>
      <span className="absolute bottom-[calc(var(--cut)+8cqw)] left-1/2 h-[22cqw] w-[22cqw] -translate-x-1/2 rounded-full border-[1.6cqw] border-white p-[5cqw]"><i className="block h-full w-full rounded-[2cqw] bg-[#ff3b30]" /></span>
    </div>
  );
}
function Edit() {
  const wave = Array.from({ length: 34 }, (_, i) => 3 + Math.abs(Math.sin(i * 1.7) * 9 + Math.sin(i * 0.6) * 5));
  return (
    <div className="absolute inset-0 bg-[#17161a] pt-[14cqw]">
      <div className="relative mx-auto h-[43%] w-[58%] overflow-hidden">{[0, 1, 2].map((i) => <motion.div key={i} className="absolute inset-0" initial={{ opacity: i ? 0 : 1 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 1.15, duration: 0.01 }}><Shot i={i} className="h-full w-full" /></motion.div>)}</div>
      <div className="relative mt-[8cqw] overflow-hidden px-[5cqw]">
        <div className="flex gap-[1cqw]">{[0, 1, 2].map((i) => <motion.div key={i} className="h-[20cqw] flex-1 overflow-hidden rounded-[1.5cqw] border-[0.8cqw] border-[#ffd23f]" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.14, type: 'spring', stiffness: 260, damping: 18 }}><Shot i={i} className="h-full w-full" /></motion.div>)}</div>
        <svg viewBox="0 0 170 34" className="mt-[2cqw] w-full rounded-[1.5cqw] bg-[#1f4a44]" stroke="#7fd3c4" strokeWidth="2.4" strokeLinecap="round">{wave.map((h, i) => <path key={i} d={`M${i * 5 + 3},${17 - h} V${17 + h}`} />)}</svg>
        <motion.i className="absolute bottom-0 top-0 w-[1.4cqw] bg-white" initial={{ left: '5%' }} animate={{ left: '94%' }} transition={{ delay: 0.3, duration: 3.3, ease: 'linear' }} />
      </div>
    </div>
  );
}
function Posted() {
  return (
    <div className="absolute inset-0 text-white">
      <Shot i={0} className="h-full w-full" />
      <div className="absolute inset-x-0 bottom-0 bg-[#12100e]/80 px-[7cqw] pb-[calc(var(--cut)+8cqw)] pt-[5cqw]"><p className="f-hand text-[9cqw] leading-tight">{roll(0).caption}</p><span className="mt-[3cqw] block h-[1.2cqw] overflow-hidden rounded bg-white/30"><motion.i className="block h-full origin-left bg-white" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.6, ease: 'linear' }} /></span></div>
      <svg viewBox="0 0 90 180" className="absolute inset-0 h-full w-full overflow-visible">{Array.from({ length: 7 }, (_, i) => (
        <motion.g key={i} initial={{ x: 74, y: 132, scale: 0, opacity: 1 }} animate={{ x: 74 - ((i * 13) % 30), y: 26 - (i % 3) * 14, scale: 1.1 + (i % 3) * 0.5, opacity: 0 }} transition={{ delay: 0.5 + i * 0.28, duration: 1.7, ease: 'easeOut', opacity: { delay: 1.4 + i * 0.28, duration: 0.7 } }}><path d={HEART} fill={RED} /></motion.g>
      ))}</svg>
    </div>
  );
}
const SCREENS = [Plan, Shoot, Edit, Posted];

function Making({ title, text }: Hobby) {
  const btn = useRef<HTMLButtonElement>(null);
  const [n, setN] = useState(0);
  const [mine, setMine] = useState(false); // once pressed, it waits for the visitor
  const seen = useInView(btn, { amount: 0.4 });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!seen || mine || reduced) return;
    const t = setTimeout(() => setN((v) => v + 1), 4000);
    return () => clearTimeout(t);
  }, [n, seen, mine, reduced]);
  const step = n % 4, Screen = SCREENS[step];
  return <>
    <Words title={title} text={text} say="Press for the next step" />
    <button ref={btn} type="button" className={BTN} onClick={() => { setMine(true); setN(n + 1); }} aria-label={`Making a reel, step ${step + 1} of 4: ${STEPS[step]}. Press for the next step`}>
      <span className="absolute inset-0 bg-[#5c1a15]" /><span className="absolute inset-0 bg-[#7d231b]" style={{ clipPath: 'polygon(0 62%, 100% 36%, 100% 100%, 0 100%)' }} />
      {/* the four steps, the live one painted over */}
      <span className="absolute bottom-[6%] left-[6%] flex flex-col gap-[0.12em] text-[clamp(1.5rem,3.1vw,3rem)] leading-none">
        {STEPS.map((s, i) => <span key={s} className="f-serif relative w-fit transition-[color,transform] duration-300" style={{ color: i === step ? SUN : 'rgba(241,234,218,.38)', transform: i === step ? 'translateX(.18em)' : 'none' }}>{s}</span>)}
      </span>
      <span className="absolute right-[7%] top-[36%] [--cut:18cqw] lg:[--cut:50cqw] aspect-[9/18.6] w-[43%] rotate-[5deg] rounded-[1.6rem] bg-[#12100e] p-[1.5%] shadow-[14px_18px_0_rgba(18,8,6,0.45)] ring-2 ring-[#f1eada] lg:right-[9%] lg:top-[31%] lg:rounded-[2.4rem]">
        <span className="relative block h-full w-full overflow-hidden rounded-[1.35rem] bg-black lg:rounded-[2rem]" style={{ containerType: 'inline-size' }}>
          <AnimatePresence initial={false}>
            <motion.span key={n} className="absolute inset-0 block" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-28%' }} transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}>{ROLL.length || step === 0 ? <Screen /> : null}</motion.span>
          </AnimatePresence>
          <i className="absolute left-1/2 top-[3.5cqw] z-10 h-[6.5cqw] w-[26cqw] -translate-x-1/2 rounded-full bg-[#12100e]" />
        </span>
      </span>
    </button>
  </>;
}

/* ───────── Exploring: five hairpins up a tea hill, and at the top, the view he photographed. 640 × 640. ───────── */
const BACK = ridge([[-10, 330], [70, 300], [150, 312], [250, 262], [330, 286], [470, 250], [560, 268], [650, 240]], 12, 15);
const SLOPE = ridge([[-10, 452], [60, 420], [150, 384], [236, 330], [320, 286], [392, 250], [450, 238], [540, 242], [650, 262]], 13, 27);
const TURNS: [number, number, number][] = [[-50, 622, 42], [120, 610, 39], [330, 592, 35], [474, 566, 31], [506, 540, 28], [440, 520, 26], [280, 506, 23], [140, 488, 21], [100, 466, 19], [150, 448, 17.5], [290, 436, 16], [430, 420, 14.5], [472, 402, 13.5], [430, 386, 12.5], [330, 376, 11.5], [246, 364, 10.6], [230, 350, 10], [270, 338, 9.4], [370, 328, 8.6], [444, 316, 8], [458, 302, 7.4], [430, 290, 7], [384, 281, 6.4], [378, 269, 6], [410, 258, 5.6], [452, 240, 5.2]];
const CLIMB = ghat(TURNS), BENDS = [4, 8, 12, 16, 20].map((i) => i * 14);
/** Tea: rows of round bushes that follow the slope. */
const TEA = (() => { const r = hand(53); let dark = '', lit = ''; for (let row = 0; row < 26; row++) { const gap = 6 + row * 0.75; for (let x = -10; x < 660; x += gap * (1.2 + r() * 0.25)) { const top = SLOPE[Math.max(1, SLOPE.findIndex((p) => p[0] >= x))][1], y = top + 9 + row * (6 + row * 0.33); if (y > 652) continue; const w = gap * 0.62, a = `M${n1(x - w)},${n1(y)}a${n1(w)},${n1(w * 0.72)} 0 0 1 ${n1(w * 2)},0`; dark += a + 'Z'; if (r() > 0.25) lit += `M${n1(x - w * 0.6)},${n1(y - w * 0.42)}a${n1(w)},${n1(w * 0.72)} 0 0 1 ${n1(w * 1.25)},${n1(w * 0.05)}`; } } return { dark, lit }; })();
const CROWNS = (() => { const r = hand(71); let d = ''; for (let i = 0; i < 26; i++) { const x = i * 27 + r() * 12 - 12, s = 15 + r() * 22; d += `M${n1(x - s)},660a${n1(s)},${n1(s * 1.15)} 0 1 1 ${n1(s * 2)},0Z`; } return d; })();

function Climb({ title, text }: Hobby) {
  const btn = useRef<HTMLButtonElement>(null), bike = useRef<SVGGElement>(null);
  const [at, setAt] = useState<number | 'top'>(0); // hairpins behind him
  const [busy, setBusy] = useState(false);
  const reduced = useReducedMotion();
  const place = (v: number) => {
    const last = CLIMB.pts.length - 1, i = Math.min(last, Math.floor(v)), a = CLIMB.pts[i], b = CLIMB.pts[Math.min(last, i + 1)], before = CLIMB.pts[Math.max(0, i - 3)].c, after = CLIMB.pts[Math.min(last, i + 3)].c, k = v - i;
    const s = (a.w * 3.1) / 800, turn = clamp((after[0] - before[0]) / (a.w * 1.1), -1, 1) || 0.1, wide = Math.sign(turn) * Math.max(0.3, Math.abs(turn)); // narrows as he swings round the bend
    bike.current!.setAttribute('transform', `translate(${a.c[0] + (b.c[0] - a.c[0]) * k} ${a.c[1] + (b.c[1] - a.c[1]) * k}) scale(${s * wide} ${s}) translate(-401 -439)`);
  };
  useEffect(() => place(26), []);
  const go = () => {
    if (busy) return;
    if (at === 'top') { setAt(0); place(26); return; }
    if (reduced) { setAt('top'); return; }
    setBusy(true);
    let passed = 0;
    animate(26, CLIMB.pts.length - 1, {
      duration: 7, ease: [0.35, 0.1, 0.5, 1],
      onUpdate: (v) => { place(v); const n = BENDS.filter((b) => v >= b).length; if (n !== passed) { passed = n; setAt(n); } },
      onComplete: () => { setAt('top'); setBusy(false); },
    });
  };
  const top = at === 'top', view = ROLL[0];
  return <>
    <Words title={title} text={text} ink={top && view ? DARK : CREAM} say={top ? 'The top. Press to go again' : at ? `Hairpin ${at} of 5` : busy ? 'Going up' : 'Press to go up'} />
    <button ref={btn} type="button" className={BTN} onClick={go} aria-label={top ? 'At the top. Press to ride up again' : 'Ride up the hairpins to the view'}>
      <svg viewBox="0 0 640 640" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <rect width="640" height="640" fill="#2a2136" /><path d="M0,120 Q160,104 330,122 T640,112 V640 H0Z" fill="#45293d" /><path d="M0,182 Q180,168 340,184 T640,174 V640 H0Z" fill="#7a3f42" /><path d="M0,236 Q160,224 330,238 T640,228 V640 H0Z" fill="#c26a45" /><path d="M0,280 Q200,270 360,282 T640,274 V640 H0Z" fill="#eda75c" />
        <circle cx="196" cy="262" r="58" fill="#f0a95a" opacity="0.45" /><circle cx="196" cy="262" r="34" fill="#ffe2a0" />
        <path d={under(BACK, 640)} fill="#4d3a44" /><path d={along(BACK)} fill="none" stroke="#e09a68" strokeWidth="1.6" opacity="0.7" />
        <path d={under(SLOPE, 640)} fill="#12291f" /><path d={TEA.dark} fill="#1d4331" /><path d={TEA.lit} fill="none" stroke="#4f7d4a" strokeWidth="1.6" strokeLinecap="round" /><path d={along(SLOPE)} fill="none" stroke="#f0b070" strokeWidth="2" />
        <path d={CLIMB.wall} fill="#5a4434" /><path d={CLIMB.tar} fill="#26242a" /><path d={CLIMB.kerb} fill="#efe4cc" />
        {/* the viewpoint: one tree and a bench */}
        <path d="M486,244 q3,-22 -1,-40" fill="none" stroke="#1a1512" strokeWidth="5" strokeLinecap="round" /><path d="M450,206 q-8,-22 16,-28 q6,-18 26,-12 q22,-4 24,16 q16,8 4,24 q-34,8 -70,0Z" fill="#17301f" /><path d="M456,196 q2,-14 18,-14 M480,172 q12,-6 22,4" fill="none" stroke="#5c8a50" strokeWidth="2" strokeLinecap="round" /><path d="M508,236 h22 M512,236 v7 M526,236 v7" stroke="#1a1512" strokeWidth="3" strokeLinecap="round" />
        {/* the sign every ghat road has */}
        <g transform="translate(540 452)"><path d="M0,0 V74" stroke="#1a1512" strokeWidth="7" /><path d="M0,-34 L34,0 L0,34 L-34,0Z" fill={SUN} stroke="#1a1512" strokeWidth="4" strokeLinejoin="round" /><path d="M-7,17 V-4 a7,7 0 0 1 14,0 V6 m-6,-4 l6,7 6,-7" fill="none" stroke="#1a1512" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></g>
        <g ref={bike}><path d="M612,106 L1380,250 Q1460,340 1330,425 L612,162Z" fill="#fff0c2" opacity="0.3" /><Triumph rider={<Rider />} /><circle cx="606" cy="133" r="70" fill="#fff0c2" opacity="0.5" /></g>
        <path d={CROWNS} fill="#0b1712" />
      </svg>
      {view && <motion.span className="absolute inset-0 block" initial={false} animate={{ clipPath: top ? 'circle(130% at 70% 36%)' : 'circle(0% at 70% 36%)' }} transition={{ duration: reduced ? 0 : 1.1, ease: EASE }}>
        <motion.img src={view.src} alt={top ? view.caption : ''} loading="lazy" className="h-full w-full object-cover object-[50%_30%]" initial={false} animate={{ scale: top ? 1 : 1.25 }} transition={{ duration: reduced ? 0 : 2.4, ease: EASE }} />
      </motion.span>}
    </button>
  </>;
}

/* ───────── Ch.6 — Off the clock: three pictures you can play with ───────── */
const SCENES = { ride: Ride, content: Making, explore: Climb };
const SHAPE: Record<Hobby['art'], string> = {
  ride: 'ride-card md:col-span-2',
  content: 'aspect-[4/5] lg:aspect-square',
  explore: 'aspect-[4/5] lg:aspect-square',
};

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

        <div className="mt-16 grid gap-5 md:grid-cols-2 md:gap-6">
          {HOBBIES.map((h, i) => { const Scene = SCENES[h.art]; return (
            <motion.article key={i} className={`hobby relative overflow-hidden ${SHAPE[h.art]}`}
              initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8% 0px' }} transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease: EASE }}>
              <Scene {...h} />
            </motion.article>
          ); })}
        </div>
      </div>
    </section>
  );
}
