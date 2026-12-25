import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'framer-motion';
import { Backdrop } from '../art';
import { CYAN, INK, PAPER, PEN as L, RED, SUN } from '../content';
import { ChapterMark, Pop, Reveal } from '../ui';

/* ───────── Ch.3 — The Print Shop: roll four inks over a sheet and keep the poster ─────────
   The sheet is one canvas, so what you see is exactly what you save. */
const W = 600, H = 840, SCALE = 2;
const INKS = [{ name: 'yellow', color: SUN }, { name: 'blue', color: CYAN }, { name: 'red', color: RED }, { name: 'black', color: INK }];
type Ctx = CanvasRenderingContext2D;
const [YELLOW, BLUE, RED_INK, KEY] = [0, 1, 2, 3];

const fillP = (c: Ctx, d: string) => c.fill(new Path2D(d));
const lineP = (c: Ctx, d: string, w = 6) => { c.lineWidth = w; c.stroke(new Path2D(d)); };
const disc = (c: Ctx, x: number, y: number, r: number) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const ring = (c: Ctx, x: number, y: number, r: number, w = 6) => { c.lineWidth = w; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); };
/** Halftone wedge: dots shrink in hard steps away from the corner (cx, cy). */
function dots(c: Ctx, cx: number, cy: number, reach: number) {
  for (let row = 0, y = 36; y < 604; y += 11, row++) for (let x = 36 + (row % 2) * 6.5; x < 566; x += 13) {
    const d = Math.hypot(x - cx, y - cy) / reach;
    if (d < 1) disc(c, x, y, d < 0.45 ? 4.4 : d < 0.75 ? 3 : 1.8);
  }
}
const HILLS = 'M36,520 Q150,400 290,490 T564,440 V604 H36Z';

type Motif = { id: string; icon: ReactNode; draw: (c: Ctx, ink: number) => void };
const MOTIFS: Motif[] = [
  {
    id: 'Sunrise',
    icon: <><circle cx="12" cy="11" r="5.5" fill={SUN} /><path d="M12,1.5 V3 M3,11 H4.5 M19.5,11 H21 M5.5,4.5 l1,1 M18.5,4.5 l-1,1 M2,20 Q8,14 13,18 T22,16" fill="none" /></>,
    draw: (c, ink) => {
      if (ink === YELLOW) disc(c, 300, 310, 178);
      if (ink === BLUE) { fillP(c, HILLS); dots(c, 36, 36, 330); }
      if (ink === RED_INK) {
        c.save(); c.beginPath(); c.arc(300, 310, 178, 0, 7); c.clip();
        [[322, 14], [350, 22], [386, 30], [430, 60]].forEach(([y, h]) => c.fillRect(100, y, 400, h));
        c.restore(); dots(c, 566, 604, 260);
      }
      if (ink === KEY) {
        ring(c, 300, 310, 178); lineP(c, HILLS);
        for (let a = 0; a < 24; a++) { const t = (a * Math.PI) / 12, r = a % 2 ? 232 : 252; if (Math.sin(t) < 0.36) lineP(c, `M${300 + Math.cos(t) * 196},${310 + Math.sin(t) * 196} L${300 + Math.cos(t) * r},${310 + Math.sin(t) * r}`, 5); }
      }
    },
  },
  {
    id: 'Open road',
    icon: <><circle cx="6" cy="16" r="4" fill="none" /><circle cx="18" cy="16" r="4" fill="none" /><path d="M6,16 L10,10 H15 L18,16 M14,7 H17 M4,9 H10" fill="none" /></>,
    draw: (c, ink) => {
      if (ink === YELLOW) disc(c, 392, 226, 138);
      if (ink === BLUE) { c.fillRect(36, 540, 528, 64); dots(c, 36, 36, 340); }
      if (ink === RED_INK) dots(c, 566, 540, 240);
      c.save(); c.translate(-51, 180); c.scale(2.9, 2.9);
      if (ink === YELLOW) disc(c, 164, 62, 7);
      if (ink === BLUE) { fillP(c, 'M98,76 L138,76 L140,104 L100,104Z'); disc(c, 62, 98, 14); disc(c, 180, 98, 14); }
      if (ink === RED_INK) fillP(c, 'M110,66 Q122,48 152,54 L156,70 L114,74Z M156,84 Q176,68 198,84 L194,88 Q176,76 160,88Z');
      if (ink === KEY) {
        [62, 180].forEach((x) => { ring(c, x, 98, 23, 6); ring(c, x, 98, 13, 1.4); disc(c, x, 98, 3.5); for (let a = 0; a < 4; a++) { const t = (a * Math.PI) / 4; lineP(c, `M${x - Math.cos(t) * 13},${98 - Math.sin(t) * 13} L${x + Math.cos(t) * 13},${98 + Math.sin(t) * 13}`, 1); } });
        fillP(c, 'M44,74 L84,66 L114,66 L112,74 L84,76Z');
        lineP(c, 'M110,66 Q122,48 152,54 L156,70 L114,74Z M98,76 L138,76 L140,104 L100,104Z M62,98 L104,92 L120,104 L96,104Z M96,104 L52,100', 2.4);
        lineP(c, 'M152,54 L180,98 M146,46 L160,40 L166,42', 4);
        lineP(c, 'M171,62 A7,7 0 1 1 157,62 A7,7 0 1 1 171,62', 2.4);
        lineP(c, 'M32,64 H50 M36,78 H48 M31,50 H56', 2);
        lineP(c, 'M30,124 H212', 2.4);
      }
      c.restore();
    },
  },
  {
    id: 'Cutting chai',
    icon: <><path d="M6,8 H18 L16,21 H8Z" fill={RED} /><path d="M10,5 Q8,3.5 10,1.5 M14,5 Q12,3.5 14,1.5" fill="none" /></>,
    draw: (c, ink) => {
      const glass = 'M180,250 L420,250 L386,560 Q300,580 214,560Z';
      if (ink === YELLOW) {
        c.beginPath();
        for (let i = 0; i < 36; i++) { const t = (i * Math.PI) / 18, r = i % 2 ? 196 : 252; c.lineTo(300 + Math.cos(t) * r, 350 + Math.sin(t) * r); }
        c.fill();
      }
      if (ink === BLUE) { fillP(c, 'M150,566 Q300,614 450,566 Q440,600 300,602 Q160,600 150,566Z'); dots(c, 36, 604, 230); }
      if (ink === RED_INK) { fillP(c, 'M186,306 Q300,326 414,306 L386,560 Q300,580 214,560Z'); dots(c, 566, 36, 260); }
      if (ink === KEY) {
        lineP(c, glass, 7); lineP(c, 'M186,306 Q300,326 414,306 M150,566 Q300,614 450,566 M150,566 Q160,600 300,602 Q440,600 450,566', 6);
        lineP(c, 'M232,336 L248,544 M284,342 L288,552 M338,342 L330,552', 4);
        lineP(c, 'M250,214 Q220,178 250,142 T250,76 M306,214 Q276,178 306,142 T306,76 M362,214 Q332,178 362,142 T362,76', 8);
      }
    },
  },
  {
    id: 'Hello, world',
    icon: <><rect x="2.5" y="4" width="19" height="15" fill={CYAN} /><path d="M9,8.5 L5.5,11.5 L9,14.5 M15,8.5 L18.5,11.5 L15,14.5" fill="none" /></>,
    draw: (c, ink) => {
      if (ink === YELLOW) c.fillRect(76, 170, 448, 330);
      if (ink === BLUE) { c.fillRect(76, 130, 448, 46); c.fillRect(110, 436, 180, 20); c.fillRect(306, 436, 70, 20); dots(c, 36, 604, 280); }
      if (ink === RED_INK) { c.fillRect(110, 468, 110, 14); c.fillRect(236, 468, 150, 14); dots(c, 566, 36, 240); }
      if (ink === RED_INK || ink === KEY) {
        const o = ink === KEY ? 0 : 9;
        c.save(); c.translate(o, o);
        lineP(c, 'M224,232 L142,306 L224,380 M376,232 L458,306 L376,380 M328,212 L272,400', 26);
        c.restore();
      }
      if (ink === KEY) {
        lineP(c, 'M76,130 H524 V500 H76Z M76,176 H524 M250,500 L236,560 H364 L350,500 M196,560 H404', 7);
        [104, 130, 156].forEach((x) => disc(c, x, 153, 8));
      }
    },
  },
];

type Run = { no: number; off: number[][] };
/** Hand pressure: every run lands a little differently, so no two prints match. */
const newRun = (): Run => {
  const r = (lo: number, hi: number) => lo + Math.random() * (hi - lo);
  return { no: Math.ceil(Math.random() * 999), off: [[r(-3, 3), r(-3, 3)], [r(-8, -4), r(1, 5)], [r(4, 8), r(-5, -1)], [0, 0]] };
};

function makePlate(motif: Motif, name: string, no: number, ink: number) {
  const el = document.createElement('canvas');
  el.width = W * SCALE; el.height = H * SCALE;
  const c = el.getContext('2d')!;
  c.scale(SCALE, SCALE);
  c.fillStyle = c.strokeStyle = INKS[ink].color;
  c.lineCap = c.lineJoin = 'round';
  c.save(); c.beginPath(); c.rect(36, 36, 528, 568); c.clip();
  motif.draw(c, ink);
  c.restore();
  if (ink !== YELLOW) {
    c.textAlign = 'center';
    c.font = '900 100px Fraunces, serif';
    const size = Math.min(118, (100 * 510) / c.measureText(name).width);
    c.font = `900 ${size}px Fraunces, serif`;
    c.fillText(name, 300, 700 + size * 0.35);
    c.lineWidth = 3; c.strokeText(name, 300, 700 + size * 0.35); // thicken the hairlines, they clog when misprinted
  }
  if (ink === KEY) {
    c.lineWidth = 5; c.strokeRect(36, 36, 528, 568);
    c.font = '700 17px Inter, sans-serif';
    c.textAlign = 'left'; c.fillText('PULLED BY HAND', 38, 800);
    c.textAlign = 'center'; c.fillText(`No. ${String(no).padStart(3, '0')}`, 300, 800);
    c.textAlign = 'right'; c.fillText('SREE.RUNS-ON.DEV', 562, 800);
  }
  // dry specks where the ink didn't take
  c.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 420; i++) disc(c, Math.random() * W, Math.random() * H, 0.4 + Math.random() * 1.1);
  return el;
}

export function PrintShop() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const plates = useRef<HTMLCanvasElement[]>([]);
  const job = useRef({ pass: 0, reach: 0 }); // the inks already down, and how much of the current one is rolled (0–1)
  const drag = useRef<number | null>(null);
  const auto = useRef<ReturnType<typeof animate> | null>(null);
  const [motif, setMotif] = useState(0);
  const [name, setName] = useState('');
  const [run, setRun] = useState(newRun);
  const [pass, setPass] = useState(0);
  const reduced = useReducedMotion();
  const at = useMotionValue(0);
  const left = useTransform(at, (v) => `${v * 100}%`);
  const grain = useTransform(at, (v) => `${v * 260}px 0`);
  const done = pass === INKS.length;
  const shown = name.trim().toUpperCase() || 'YOUR NAME';

  const paint = useCallback(() => {
    const c = canvas.current?.getContext('2d');
    if (!c || !plates.current.length) return;
    const { pass: n, reach } = job.current, w = W * SCALE, h = H * SCALE;
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = PAPER; c.fillRect(0, 0, w, h);
    if (n < 4) { c.globalAlpha = 0.1; c.drawImage(plates.current[KEY], 0, 0); c.globalAlpha = 1; } // pencil guide
    c.globalCompositeOperation = 'multiply';
    for (let i = 0; i <= Math.min(n, 3); i++) {
      const [ox, oy] = run.off[i];
      c.save();
      if (i === n) { c.beginPath(); c.rect(n % 2 ? w * (1 - reach) : 0, 0, w * reach, h); c.clip(); } // odd inks roll right to left
      c.drawImage(plates.current[i], ox * SCALE, oy * SCALE);
      c.restore();
    }
  }, [run]);

  useEffect(() => {
    let live = true;
    const make = () => { if (live) { plates.current = INKS.map((_, i) => makePlate(MOTIFS[motif], shown, run.no, i)); paint(); } };
    document.fonts.load('900 100px Fraunces').then(make, make);
    return () => { live = false; };
  }, [motif, shown, run, paint]);

  useMotionValueEvent(at, 'change', (x) => {
    const j = job.current;
    if (j.pass >= 4) return;
    j.reach = Math.max(j.reach, j.pass % 2 ? 1 - x : x);
    if (j.reach > 0.985) { j.pass += 1; j.reach = 0; setPass(j.pass); navigator.vibrate?.(15); }
    paint();
  });

  const roll = () => {
    auto.current?.stop();
    auto.current = animate(at, job.current.pass % 2 ? 0 : 1, { duration: reduced ? 0.01 : 0.9, ease: [0.5, 0, 0.3, 1] });
  };
  const again = () => {
    auto.current?.stop();
    job.current = { pass: 4, reach: 0 }; // park the roller without printing
    at.set(0);
    job.current = { pass: 0, reach: 0 };
    setPass(0);
    setRun(newRun());
  };
  const save = () => canvas.current!.toBlob((blob) => {
    if (!blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `print-${shown.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-')}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current === null) return;
    at.set(Math.min(1, Math.max(0, at.get() + ((e.clientX - drag.current) / e.currentTarget.offsetWidth) * 1.15)));
    drag.current = e.clientX;
  };
  const drop = () => { drag.current = null; };
  const ink = INKS[Math.min(pass, 3)];

  return (
    <section id="press" className="isolate relative overflow-hidden bg-[var(--paper)] px-6 py-28 text-[var(--ink)] md:px-10 md:py-24">
      <Backdrop tone="violet" />
      <div className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-12 md:min-h-[calc(100svh-12rem)] md:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal><ChapterMark no="III" name="The print shop" /></Reveal>
          <Reveal delay={0.1}><h2 className="f-serif font-black uppercase leading-[0.85] text-[clamp(3rem,7vw,7rem)] mt-4"><Pop>Pull your</Pop><br /><Pop>own</Pop> <span className="italic font-light normal-case"><Pop>print</Pop></span>.</h2></Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-lg leading-relaxed opacity-80">This whole story is printed in four inks, a little out of line on purpose. Put your name through the press and take one home.</p>
            <label className="mt-8 block max-w-md">
              <span className="t-label">Your name</span>
              <input className="field f-serif !text-2xl" value={name} onChange={(e) => setName(e.target.value)} maxLength={16} placeholder="Type it here" autoComplete="given-name" />
            </label>
            <div role="group" aria-label="Pick a picture" className="mt-8 flex flex-wrap gap-4">
              {MOTIFS.map((m, i) => (
                <button key={m.id} type="button" aria-pressed={i === motif} aria-label={m.id} title={m.id} onClick={() => setMotif(i)}
                  className={`grid h-16 w-16 place-items-center border-2 border-[#12100e] transition-transform ${i === motif ? '-rotate-3 bg-[var(--ink)] shadow-[-4px_-3px_0_var(--cyan),4px_4px_0_var(--magenta)]' : 'bg-[#8f887a] hover:-translate-y-1 hover:bg-[var(--ink)]'}`}>
                  <svg viewBox="0 0 24 24" className="h-10 w-10" {...L} stroke={INK} strokeWidth={1.6} aria-hidden>{m.icon}</svg>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col items-center gap-8">
          <motion.div
            className={`relative aspect-[5/7] w-[min(76vw,400px,calc((100svh-260px)*5/7))] select-none ${done ? '' : 'cursor-grab active:cursor-grabbing'}`}
            style={{ touchAction: 'pan-y' }} animate={{ rotate: done ? -2.5 : 0, y: done ? -6 : 0 }} transition={{ type: 'spring', stiffness: 200, damping: 12 }}
            onPointerDown={(e) => { if (done) return; auto.current?.stop(); drag.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
            onPointerMove={move} onPointerUp={drop} onPointerCancel={drop}
          >
            <canvas ref={canvas} width={W * SCALE} height={H * SCALE} role="img" aria-label={`Poster for ${shown}: ${MOTIFS[motif].id}`} className="block h-full w-full shadow-[-7px_5px_0_var(--cyan),7px_-5px_0_var(--magenta)]" />
            {!done && (
              <motion.div aria-hidden className="absolute -inset-y-5 w-0" style={{ left }}>
                <span className="absolute inset-y-0 left-0 w-2 -translate-x-1/2 border-2 border-[#12100e] bg-[var(--ink)]" />
                <motion.span className="absolute inset-y-3 left-0 w-11 -translate-x-1/2 border-2 border-[#12100e] shadow-[0_0_0_2px_var(--ink)]"
                  style={{ backgroundColor: ink.color, backgroundImage: 'repeating-linear-gradient(90deg, transparent 0 9px, rgba(241,234,218,0.35) 9px 11px)', backgroundPosition: grain }} />
                <span className="hob-nudge absolute left-0 top-1/2 grid h-8 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center border-2 border-[#12100e] bg-[var(--ink)] text-sm font-black text-[#12100e]">{pass % 2 ? '←' : '→'}</span>
              </motion.div>
            )}
            {done && (
              <motion.span aria-hidden className="absolute -right-5 -top-5 border-2 border-[#12100e] bg-[var(--sun)] px-4 py-2 f-serif text-xl font-black italic text-[#12100e] shadow-[-3px_-3px_0_var(--cyan),4px_4px_0_var(--magenta)]"
                initial={{ scale: 2.4, opacity: 0, rotate: 20 }} animate={{ scale: 1, opacity: 1, rotate: 7 }} transition={{ type: 'spring', stiffness: 420, damping: 18 }}>
                Fresh off the press!
              </motion.span>
            )}
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            {done ? <>
              <button type="button" onClick={save} className="sv-btn bg-[var(--sun)] px-6 py-3.5 font-semibold text-[#12100e]">Save your print</button>
              <button type="button" onClick={again} className="t-label underline decoration-[var(--coral)] decoration-2 underline-offset-4 hover:text-[var(--coral)]">Pull another</button>
            </> : <>
              <button type="button" onClick={roll} className="sv-btn min-w-[190px] border-2 border-[#12100e] px-6 py-3 font-semibold" style={{ background: ink.color, color: pass === KEY ? PAPER : INK }}>Roll the {ink.name}</button>
              <span className="flex items-center gap-2" aria-hidden>
                {INKS.map((k, i) => <i key={k.name} className={`block h-4 w-4 border-2 border-[var(--ink)] transition-transform ${i === pass ? 'scale-125 -rotate-6' : ''}`} style={{ background: i <= pass ? k.color : 'transparent' }} />)}
              </span>
            </>}
            <span role="status" className="sr-only">{done ? 'All four inks are down. Your print is ready.' : `Ink ${pass + 1} of 4: ${ink.name}`}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
