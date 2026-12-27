import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Stone, Triumph } from '../ride';

/* ───────── The last view: parked on the ghat road at night, Tirupati below ─────────
   Everything is drawn on a 1600 × 760 sheet. The rock, trees, houses and stars come from one seeded hand,
   worked out once when the file loads, so the scene is a handful of paths and costs nothing to scroll. */
type P = [number, number];
const INK = '#0a0b10', CREAM = '#f1eada', SUN = '#ffd23f', WARM = '#ffb347';
const hand = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const n1 = (v: number) => Math.round(v * 10) / 10;
const poly = (pts: P[]) => `M${pts.map(([x, y]) => `${n1(x)},${n1(y)}`).join('L')}Z`;

/** A skyline broken up the way rock breaks: halve every edge and nudge the middle, a few times over. */
function ridge(pts: P[], rough: number, seed: number): P[] {
  const r = hand(seed);
  for (let pass = 0; pass < 4; pass++, rough *= 0.52) pts = pts.flatMap((p, i) => { const q = pts[i + 1]; return q ? [p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + (r() - 0.5) * rough] as P] : [p]; });
  return pts;
}
const heightAt = (line: P[], x: number) => { const i = Math.max(1, line.findIndex((p) => p[0] >= x)), [a, b] = [line[i - 1], line[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0] || 1); };
const under = (line: P[]) => `${poly(line).slice(0, -1)}L${line[line.length - 1][0]},760L${line[0][0]},760Z`;
const along = (line: P[]) => `M${line.map(([x, y]) => `${n1(x)},${n1(y)}`).join('L')}`;

/** A cliff band under a rim: square-cut blocks in two courses with a ledge between. Faces turned to the moon go in `lit`. */
function cliff(line: P[], from: number, to: number, tall: number, seed: number) {
  const r = hand(seed); let lit = '', dark = '';
  for (const [start, size] of [[0, 0.56], [0.6, 0.44]]) for (let x = from + start * 14; x < to - start * 14;) {
    const w = 10 + r() * 24, end = Math.min(to, x + w), y1 = heightAt(line, x) + 3 + tall * start * Math.min(1, 0.2 + (x - from) / 70, 0.2 + (to - x) / 90), y2 = heightAt(line, end) + 3 + tall * start * Math.min(1, 0.2 + (x - from) / 70, 0.2 + (to - x) / 90), fade = Math.min(1, 0.2 + (x - from) / 70, 0.2 + (to - x) / 90), h = tall * size * (0.72 + r() * 0.45) * fade, turn = x + (end - x) * (0.3 + r() * 0.3), slip = r() * 4 - 2;
    dark += poly([[x, y1], [turn, (y1 + y2) / 2], [turn + slip, (y1 + y2) / 2 + h], [x + 1, y1 + h * 0.94]]);
    if (r() > 0.3) lit += poly([[turn + 1, (y1 + y2) / 2], [end - 1.5, y2], [end - 2, y2 + h * (0.86 + r() * 0.1)], [turn + slip + 1, (y1 + y2) / 2 + h * 0.97]]);
    x = end + (r() > 0.82 ? 3 + r() * 6 : 0);
  }
  return { lit, dark };
}
/** Scrub: small crowns, bigger and closer together further down the slope. */
function scrub(line: P[], from: number, to: number, start: number, depth: number, count: number, seed: number) {
  const r = hand(seed); let d = '';
  for (let i = 0; i < count; i++) { const x = from + r() * (to - from), k = Math.sqrt(r()), y = heightAt(line, x) + start + k * depth, s = 2.5 + k * 7; d += `M${n1(x - s)},${n1(y)}q${n1(s * 0.2)},${n1(-s * 1.1)} ${n1(s)},${n1(-s)}q${n1(s * 0.9)},${n1(-s * 0.1)} ${n1(s)},${n1(s)}`; }
  return d;
}

const FAR = ridge([[-20, 262], [90, 250], [150, 214], [420, 206], [500, 236], [640, 262], [760, 250], [830, 208], [1120, 200], [1190, 232], [1330, 262], [1420, 236], [1470, 214], [1620, 210]], 20, 11);
const MID = ridge([[620, 420], [760, 392], [900, 352], [1010, 338], [1090, 312], [1410, 304], [1490, 330], [1620, 352]], 20, 23);
const HILL = ridge([[-20, 236], [60, 226], [330, 214], [396, 226], [452, 262], [520, 318], [610, 386], [720, 446], [860, 492], [980, 536], [1070, 584], [1160, 622], [1270, 652], [1420, 672]], 22, 37);
const FAR_ROCK = [cliff(FAR, 140, 440, 44, 5), cliff(FAR, 820, 1150, 48, 6), cliff(FAR, 1460, 1610, 40, 7)], MID_ROCK = cliff(MID, 1070, 1470, 60, 9), HILL_ROCK = cliff(HILL, -10, 430, 74, 13);
const HILL_SCRUB = scrub(HILL, -10, 1150, 84, 330, 820, 41), MID_SCRUB = scrub(MID, 640, 1610, 60, 190, 420, 43);

/* The climb: centre line and width, near to far. Seen from across the valley, so it thins out as it goes up. */
const CLIMB: [number, number, number][] = [[-60, 668, 34], [150, 652, 31], [400, 620, 27], [560, 588, 24], [604, 562, 22], [540, 542, 20], [350, 534, 18], [170, 516, 16.5], [104, 494, 15], [160, 474, 13.5], [310, 464, 12], [440, 450, 11], [482, 432, 10], [430, 418, 9], [300, 410, 8], [214, 396, 7.4], [196, 380, 6.8], [250, 368, 6], [340, 358, 5.2], [376, 344, 4.6], [340, 332, 4.2], [270, 322, 3.8], [250, 306, 3.4], [284, 288, 3]];
const ROAD = (() => {
  const out: { c: P; w: number; up: P; low: P; t: number }[] = [];
  const cr = (a: number, b: number, c: number, d: number, t: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  const at = (i: number) => CLIMB[Math.min(CLIMB.length - 1, Math.max(0, i))];
  for (let i = 0; i < CLIMB.length - 1; i++) for (let k = 0; k < 14; k++) { const t = k / 14, v = [0, 1, 2].map((j) => cr(at(i - 1)[j], at(i)[j], at(i + 1)[j], at(i + 2)[j], t)); out.push({ c: [v[0], v[1]], w: v[2], up: [0, 0], low: [0, 0], t: i + t }); }
  out.forEach((p, i) => {
    const a = out[Math.max(0, i - 1)].c, b = out[Math.min(out.length - 1, i + 1)].c, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    let nx = -dy / L, ny = dx / L; if (ny < 0 || (Math.abs(ny) < 0.02 && nx < 0)) { nx = -nx; ny = -ny; }
    const h = p.w / 2; p.low = [p.c[0] + nx * h * 1.15, p.c[1] + ny * h * 0.62]; p.up = [p.c[0] - nx * h * 1.15, p.c[1] - ny * h * 0.62];
  });
  return out;
})();
const quads = (pick: (i: number) => boolean, make: (a: (typeof ROAD)[0], b: (typeof ROAD)[0]) => P[]) => ROAD.slice(0, -1).map((p, i) => (pick(i) ? poly(make(p, ROAD[i + 1])) : '')).join('');
const drop = (p: P, d: number): P => [p[0], p[1] + d];
const TAR = quads(() => true, (a, b) => [a.up, [b.up[0] + (b.up[0] - a.up[0]) * 0.1, b.up[1]], [b.low[0] + (b.low[0] - a.low[0]) * 0.1, b.low[1]], a.low]);
const WALL = quads(() => true, (a, b) => [a.low, b.low, drop(b.low, b.w * 0.42), drop(a.low, a.w * 0.42)]);
const KERB = quads((i) => i % 2 === 0, (a, b) => [drop(a.low, -a.w * 0.2), drop(b.low, -b.w * 0.2), drop(b.low, b.w * 0.08), drop(a.low, a.w * 0.08)]);
const LAMPS = ROAD.filter((_, i) => i > 14 && i % 17 === 0);
const DRIVE = along(ROAD.map((p) => p.c));

/* Tirupati: flat roofs, water tanks, lit windows, and the gopuram standing over them. */
const TOWN = (() => {
  const r = hand(77), back: string[] = [], front: string[] = []; let tanks = '', win = '', win2 = '', wires = '';
  const row = (into: string[], y: number, lo: number, hi: number, lit: number) => { for (let x = 600; x < 1620;) {
    const w = lo + r() * lo, crowd = 1 - Math.min(1, Math.abs(x - 1120) / 620), h = lo * 0.5 + r() * hi * (0.45 + crowd * 0.75); into.push(poly([[x, y], [x, y - h], [x + w, y - h], [x + w, y]]));
    if (r() > 0.6) tanks += `M${n1(x + w * 0.2)},${n1(y - h)}v-5h${n1(w * 0.3)}v5Z`; if (r() > 0.88) wires += `M${n1(x + w * 0.7)},${n1(y - h)}v${n1(-10 - r() * 12)}`;
    for (let a = x + 4; a < x + w - 5; a += 7.5) for (let b = y - h + 5; b < y - 5; b += 9) if (r() < lit) { const s = `M${n1(a)},${n1(b)}h3.4v4.2h-3.4Z`; if (r() > 0.3) win += s; else win2 += s; }
    x += w + (r() > 0.8 ? 5 : 0.5);
  } };
  row(back, 566, 15, 44, 0.3); row(front, 596, 21, 40, 0.34);
  let far = ''; for (let i = 0; i < 170; i++) { const x = 640 + r() * 980, y = 500 + r() * 24; far += `M${n1(x)},${n1(y)}h${n1(1.4 + r() * 1.4)}v1.6h-2Z`; }
  return { back: back.join(''), front: front.join(''), tanks, win, win2, wires, far };
})();
const STARS = (() => { const r = hand(5); const s = (k: number, a: number, b: number) => Array.from({ length: k }, () => { const q = a + r() * b; return `M${n1(r() * 1600)},${n1(r() * 190)}h${n1(q)}v${n1(q)}h${n1(-q)}Z`; }).join(''); return { faint: s(150, 0.9, 0.9), bright: s(34, 1.7, 1.2), wink: Array.from({ length: 9 }, (): P => [r() * 1600, 14 + r() * 150]) }; })();
/** Near trees along the drop: trunks, round crowns, a few coconut palms leaning over the town. */
const TREES = (() => { const r = hand(91); let d = '', edge = ''; for (let i = 0; i < 74; i++) { const x = i * 22 + r() * 14, gap = x > 640 && x < 1500 ? 0.55 : 1, s = (13 + r() * 20) * gap, y = 640 - s * 0.7; d += `M${n1(x - s)},${n1(y + s)}a${n1(s)},${n1(s * 0.92)} 0 1 1 ${n1(s * 2)},0Z`; if (r() > 0.45) edge += `M${n1(x + s * 0.1)},${n1(y - s * 0.02)}q${n1(s * 0.5)},${n1(s * 0.05)} ${n1(s * 0.72)},${n1(s * 0.5)}`; } return { d, edge }; })();
const GRASS = (() => { const r = hand(17); let d = ''; for (let i = 0; i < 230; i++) { const x = r() * 1600, y = 676 + r() * 6; d += `M${n1(x)},${n1(y)}q${n1(r() * 4 - 2)},-8 ${n1(r() * 10 - 5)},${n1(-9 - r() * 10)}`; } return d; })();
const GRIT = (() => { const r = hand(29); let d = ''; for (let i = 0; i < 190; i++) d += `M${n1(r() * 1600)},${n1(694 + r() * 62)}h${n1(2 + r() * 9)}`; return d; })();

function Palm({ x, y, s, lean }: { x: number; y: number; s: number; lean: number }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={INK} strokeLinecap="round">
    <path d={`M0,0 Q${lean * 0.2},-60 ${lean},-112`} strokeWidth="6" />
    {[-168, -142, -112, -70, -40, -12, 14].map((a, i) => { const t = (a * Math.PI) / 180, l = 44 + (i % 3) * 6, ex = lean + Math.cos(t) * l, ey = -112 + Math.sin(t) * l * 0.6 + 20; return <g key={a}><path d={`M${lean},-112 Q${lean + Math.cos(t) * l * 0.6},${-126 + Math.sin(t) * l * 0.7} ${ex},${ey}`} strokeWidth="4" />{[0.45, 0.65, 0.85].map((k) => <path key={k} d={`M${lean + (ex - lean) * k},${-118 + (ey + 112) * k * 0.7} l${Math.cos(t) * 5},14`} strokeWidth="3.4" />)}</g>; })}
  </g>;
}
/** The temple gateway: tiers stepping in, a barrel roof, finials. Floodlit from below, as it is every night. */
function Gopuram() {
  const tiers = [[66, 20], [57, 17], [49, 15], [41.5, 13.5], [35, 12], [29, 11]]; let y = 0;
  return <g transform="translate(1124 568)">
    <path d="M-40,0 V-22 H40 V0Z" fill="#8a5a2b" /><path d="M-9,0 V-16 Q0,-24 9,-16 V0Z" fill={INK} />
    {tiers.map(([w, h], i) => { const top = -22 - y - h, base = -22 - y; y += h; return <g key={i}><path d={poly([[-w / 2 - 2, base], [w / 2 + 2, base], [w / 2 - 2.6, top], [-w / 2 + 2.6, top]])} fill={['#b9782f', '#c98a38', '#cf9440', '#c98a38', '#b9782f', '#a56a2c'][i]} /><path d={`M${-w / 2 - 3.5},${base} H${w / 2 + 3.5}`} stroke="#ffd98a" strokeWidth="1.8" />{Array.from({ length: 5 - Math.floor(i / 2) }, (_, k, a = 5 - Math.floor(i / 2)) => <path key={k} d={`M${(k - (a - 1) / 2) * (w / (a + 0.6))},${base - 3} v${-h * 0.5}`} stroke={k === (a - 1) / 2 ? INK : '#6e431c'} strokeWidth={k === (a - 1) / 2 ? 4 : 3} strokeLinecap="round" />)}</g>; })}
    <path d={`M-15,${-22 - y} Q-17,${-36 - y} 0,${-37 - y} Q17,${-36 - y} 15,${-22 - y}Z`} fill="#d79c46" />{[-9, -4.5, 0, 4.5, 9].map((x) => <path key={x} d={`M${x},${-35 - y} v-7`} stroke="#ffd98a" strokeWidth="1.8" strokeLinecap="round" />)}
  </g>;
}

const LAYER = 'absolute inset-0 h-full w-full overflow-visible';
const SHEET = { viewBox: '0 0 1600 760', preserveAspectRatio: 'xMidYMax slice', className: LAYER } as const;

export function NightRoad() {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [on, setOn] = useState(true);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start end', 'end end'] });
  const k = reduced ? 0 : 1;
  const sky = useTransform(scrollYProgress, [0, 1], [-70 * k, 0]), far = useTransform(scrollYProgress, [0, 1], [-34 * k, 0]), near = useTransform(scrollYProgress, [0, 1], [46 * k, 0]);

  return (
    <div ref={box} className="relative isolate h-[104vw] max-h-[760px] min-h-[380px] overflow-hidden bg-[#0a0d17] md:h-[54vw]">
      <motion.svg {...SHEET} style={{ y: sky }} aria-hidden>
        <rect y="-120" width="1600" height="880" fill="#0a0d17" /><path d="M0,96 Q420,72 820,104 T1600,84 V760 H0Z" fill="#0e1322" /><path d="M0,172 Q380,196 760,168 T1600,182 V760 H0Z" fill="#131a2e" /><path d="M0,240 Q500,222 900,246 T1600,232 V760 H0Z" fill="#1a233b" />
        <path d={STARS.faint} fill="#8f98b5" /><path d={STARS.bright} fill={CREAM} />{STARS.wink.map(([x, y], i) => <path key={i} className="lamp" style={{ animationDelay: `${i * -0.7}s` }} d={`M${x},${y - 5} L${x + 1.2},${y - 1.2} L${x + 5},${y} L${x + 1.2},${y + 1.2} L${x},${y + 5} L${x - 1.2},${y + 1.2} L${x - 5},${y} L${x - 1.2},${y - 1.2}Z`} fill={CREAM} />)}
        <g transform="translate(-176 30)"><circle cx="1290" cy="112" r="118" fill="#1c2540" opacity="0.6" /><circle cx="1290" cy="112" r="80" fill="#27324f" opacity="0.7" /><circle cx="1290" cy="112" r="46" fill="#f3ecd9" /><path d="M1290,66 a46,46 0 0 1 0,92 a60,60 0 0 0 14,-46 a60,60 0 0 0 -14,-46Z" fill="#fffaf0" /><g fill="#d9cfb6"><circle cx="1274" cy="98" r="9" /><circle cx="1296" cy="126" r="6" /><circle cx="1268" cy="124" r="4" /><circle cx="1303" cy="92" r="4.5" /></g>
        <path d="M1120,146 q60,-14 118,-6 q40,-12 92,-2 q58,-6 104,8 q-70,6 -120,3 q-56,9 -98,1 q-52,4 -96,-4Z" fill="#2b3654" /><path d="M1176,140 q30,-6 62,0 q40,-11 88,-2 q30,-3 58,2" fill="none" stroke="#7f8cad" strokeWidth="2" strokeLinecap="round" /></g><path d="M250,120 q70,-12 130,-3 q60,-9 122,4 q-80,7 -128,3 q-66,6 -124,-4Z" fill="#161e34" />
      </motion.svg>

      <motion.svg {...SHEET} style={{ y: far }} aria-hidden>
        <path d={under(FAR)} fill="#202b46" />{FAR_ROCK.map((c, i) => <g key={i}><path d={c.dark} fill="#182137" /><path d={c.lit} fill="#33415f" /></g>)}<path d={along(FAR)} fill="none" stroke="#66779c" strokeWidth="2" />
        {/* the town's own glow on the haze */}
        <path d="M560,520 Q700,430 1120,424 T1640,470 V620 H560Z" fill="#2c2a3c" /><path d="M700,540 Q840,474 1120,466 T1560,520 V620 H700Z" fill="#43343c" />
        <path d={under(MID)} fill="#161d30" opacity="0.94" /><path d={MID_ROCK.dark} fill="#101626" /><path d={MID_ROCK.lit} fill="#2a3652" /><path d={along(MID)} fill="none" stroke="#5a6b90" strokeWidth="2" /><path d={MID_SCRUB} fill="#10172a" />
      </motion.svg>

      <svg {...SHEET} aria-hidden>
        {/* Tirupati */}
        <path d="M600,560 Q760,478 1120,470 T1620,540 V640 H600Z" fill="#4b3639" opacity="0.75" /><path d={TOWN.far} fill={WARM} opacity="0.75" /><path d={TOWN.back} fill="#2a2430" /><Gopuram /><path d={TOWN.front} fill="#1b1824" /><path d={TOWN.tanks} fill="#14121b" /><path d={TOWN.wires} stroke="#14121b" strokeWidth="1.6" fill="none" />
        <path d={TOWN.win} fill={SUN} /><path d={TOWN.win2} fill="#ff9a56" /><path d="M620,602 H1620" stroke="#ffcf7a" strokeWidth="3" strokeDasharray="3 23" strokeLinecap="round" />
        {/* the hill in front, and the way up */}
        <path d={under(HILL)} fill="#10141f" /><path d={HILL_ROCK.dark} fill="#0b0e17" /><path d={HILL_ROCK.lit} fill="#28324a" /><path d={along(HILL)} fill="none" stroke="#7483a5" strokeWidth="2.2" /><path d={HILL_SCRUB} fill="#0b0e16" stroke="#1b2333" strokeWidth="1.1" />
        <path d={WALL} fill="#4a4338" /><path d={TAR} fill="#2f3038" /><path d={KERB} fill="#d9d2c1" />
        {LAMPS.map((p, i) => <g key={i} transform={`translate(${n1(p.up[0])} ${n1(p.up[1])}) scale(${n1(p.w) / 20})`}><ellipse cx="4" cy="12" rx="44" ry="12" fill={WARM} opacity="0.16" /><ellipse cx="4" cy="11" rx="25" ry="7" fill={WARM} opacity="0.28" /><path d="M0,4 V-34 q0,-6 8,-6" fill="none" stroke="#565d70" strokeWidth="2.6" /><circle cx="9" cy="-38" r="13" fill={WARM} opacity="0.22" /><circle cx="9" cy="-38" r="5.5" fill="#fff0c2" /></g>)}
        {!reduced && [[34, 0, 1], [46, -19, 1], [40, -9, 0]].map(([dur, begin, up], i) => <g key={i}><g><circle r="7" fill={up ? '#ff5a3c' : '#fff3c4'} opacity="0.25" /><circle cx="-2" r="2" fill={up ? '#ff5a3c' : '#fff3c4'} /><circle cx="2.5" r="2" fill={up ? '#ff5a3c' : '#fff3c4'} /></g><animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={DRIVE} keyPoints={up ? '0;1' : '1;0'} keyTimes="0;1" calcMode="linear" /></g>)}
      </svg>

      <motion.svg {...SHEET} style={{ y: near }} aria-hidden>
        <Palm x={1470} y={650} s={1.3} lean={26} /><Palm x={1530} y={654} s={0.95} lean={-12} />
        <path d={TREES.d} fill={INK} /><path d={TREES.edge} fill="none" stroke="#2a3348" strokeWidth="2" strokeLinecap="round" />
        <rect y="630" width="1600" height="190" fill={INK} />
      </motion.svg>

      <svg {...SHEET} aria-hidden>
        {/* verge, painted parapet, stone */}
        <path d="M0,664 Q400,656 800,662 T1600,658 V700 H0Z" fill="#12151a" /><path d={GRASS} fill="none" stroke="#2b3a34" strokeWidth="2" strokeLinecap="round" />
        {Array.from({ length: 15 }, (_, i) => { const x = 14 + i * 112, light = i % 2 === 0; return x > 420 && x < 540 ? null : <g key={i} transform={`translate(${x} 0)`}><path d="M0,686 V648 H58 V686Z" fill={light ? '#b9b2a2' : '#16171d'} /><path d="M0,648 L9,640 H67 L58,648Z" fill={light ? '#efe8d8' : '#3a4257'} /><path d="M58,648 L67,640 V678 L58,686Z" fill={light ? '#8a8475' : '#0d0e13'} /><path d={`M0,${662 + (i * 5) % 9} l${6 + (i * 7) % 8},3 M${44 - (i * 11) % 20},686 l4,-5 5,5`} fill="none" stroke="#12151a" strokeWidth="2" /></g>; })}
        <path d="M0,688 H1600 V820 H0Z" fill="#22232a" /><path d="M0,688 H1600" stroke="#3c3e48" strokeWidth="3" /><path d={GRIT} stroke="#30323b" strokeWidth="2" /><path d="M0,697 H1600" stroke="#8d8879" strokeWidth="3.5" opacity="0.7" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 178 - 40},742 h96 l-8,9 h-96Z`} fill="#b9b2a2" opacity="0.85" />)}

        {/* lamp on the tar, tail light behind, shadow underneath */}
        <g style={{ opacity: on ? 1 : 0, transition: 'opacity .18s' }}>
          <path d="M1010,476 L1700,588 V800 H1260 L1010,508Z" fill="#fff0c2" opacity="0.07" /><path d="M1010,480 L1700,630 V780 H1330 L1010,504Z" fill="#fff0c2" opacity="0.09" /><path d="M1010,484 L1700,672 V760 H1430 L1010,500Z" fill="#fff0c2" opacity="0.12" />
          <ellipse cx="1390" cy="722" rx="300" ry="26" fill="#fff0c2" opacity="0.14" /><ellipse cx="1370" cy="722" rx="190" ry="16" fill="#fff0c2" opacity="0.2" /><circle cx="1012" cy="486" r="40" fill="#fff0c2" opacity="0.14" /><circle cx="1012" cy="486" r="26" fill="#fff0c2" opacity="0.22" />
          {!reduced && [[1110, 540, 0], [1210, 620, -1.6], [1290, 590, -3], [1410, 650, -0.8], [1160, 580, -2.4]].map(([x, y, d], i) => <circle key={i} className="moth" style={{ animationDelay: `${d}s` }} cx={x} cy={y} r="2.4" fill={CREAM} />)}
          <ellipse cx="560" cy="716" rx="120" ry="13" fill="#e8322b" opacity="0.2" /><circle cx="664" cy="518" r="20" fill="#e8322b" opacity="0.25" />
        </g>
        <path d="M600,714 Q820,700 1052,714 Q1080,722 1040,726 Q820,736 612,726 Q580,720 600,714Z" fill="#07070a" />
      </svg>

      <svg viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" className={`${LAYER} pointer-events-none`}>
        <svg x="456" y="586" width="82" height="103" viewBox="0 0 120 150"><Stone km={0} name="TIRUPATI" /></svg>
        <g transform="translate(560 390) scale(0.74)" filter="url(#edge)" role="button" aria-label={on ? 'Switch the headlight off' : 'Switch the headlight on'} tabIndex={0} className="pointer-events-auto cursor-pointer" data-cursor="none"
          onClick={() => setOn(!on)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOn(!on); } }}>
          <Triumph outline={false} lamp={on} />
        </g>
      </svg>
    </div>
  );
}
