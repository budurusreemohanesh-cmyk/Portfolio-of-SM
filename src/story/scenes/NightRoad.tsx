import { useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { along, cliff, ghat, hand, n1, poly, ridge, scrub, under, type P } from '../land';
import { Palm, Stone, Triumph } from '../ride';

/* ───────── The last view: parked at the foot of the ghat road at night, Tirumala on the hill, Tirupati below ─────────
   Everything is drawn on a 1600 × 760 sheet. The rock, trees, houses and stars come from one seeded hand,
   worked out once when the file loads, so the scene is a handful of paths and costs nothing to scroll. */
const INK = '#0a0b10', CREAM = '#f1eada', SUN = '#ffd23f', WARM = '#ffb347';

const FAR = ridge([[-20, 262], [90, 250], [150, 214], [420, 206], [500, 236], [640, 262], [760, 250], [830, 208], [1120, 200], [1190, 232], [1330, 262], [1420, 236], [1470, 214], [1620, 210]], 20, 11);
const MID = ridge([[620, 420], [760, 392], [900, 352], [1010, 338], [1090, 312], [1410, 304], [1490, 330], [1620, 352]], 20, 23);
const HILL = ridge([[-20, 262], [60, 250], [220, 240], [400, 232], [590, 226], [640, 246], [690, 292], [748, 348], [820, 398], [910, 446], [1010, 500], [1090, 562], [1180, 614], [1280, 650], [1420, 674]], 20, 37);
const FAR_ROCK = [cliff(FAR, 140, 440, 44, 5), cliff(FAR, 820, 1150, 48, 6), cliff(FAR, 1460, 1610, 40, 7)], MID_ROCK = cliff(MID, 1070, 1470, 60, 9), HILL_ROCK = cliff(HILL, -10, 640, 66, 13);
const HILL_SCRUB = scrub(HILL, -10, 1150, 84, 330, 820, 41), MID_SCRUB = scrub(MID, 640, 1610, 60, 190, 420, 43);

/* The climb: centre line and width, near to far. Seen from across the valley, so it thins out as it goes up. */
const CLIMB: [number, number, number][] = [[-60, 668, 34], [150, 652, 31], [400, 620, 27], [560, 588, 24], [604, 562, 22], [540, 542, 20], [350, 534, 18], [170, 516, 16.5], [104, 494, 15], [160, 474, 13.5], [310, 464, 12], [440, 450, 11], [482, 432, 10], [430, 418, 9], [300, 410, 8], [214, 396, 7.4], [204, 382, 6.8], [280, 370, 6.2], [440, 360, 5.6], [560, 350, 5.2], [590, 336, 4.9], [548, 325, 4.6], [440, 318, 4.3], [388, 306, 4], [412, 293, 3.8], [500, 285, 3.6], [548, 274, 3.4], [528, 262, 3.2], [492, 252, 3], [496, 238, 2.9], [508, 231, 2.8]];
const ROAD = ghat(CLIMB);
const LAMPS = ROAD.pts.filter((_, i) => i > 14 && i % 17 === 0);
const DRIVE = along(ROAD.pts.map((p) => p.c));

/* Tirupati down on the plain: flat roofs, water tanks, lit windows. */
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

/** A temple gateway: tiers stepping in, a barrel roof, finials. Floodlit from below, as it is every night. */
function Gopuram({ x, y: foot, s }: { x: number; y: number; s: number }) {
  const tiers = [[66, 20], [57, 17], [49, 15], [41.5, 13.5], [35, 12], [29, 11]]; let y = 0;
  return <g transform={`translate(${x} ${foot}) scale(${s})`}>
    <path d="M-40,8 V-22 H40 V8Z" fill="#a8672c" /><path d="M-9,8 V-16 Q0,-24 9,-16 V8Z" fill="#fff0c2" />
    {tiers.map(([w, h], i) => { const top = -22 - y - h, base = -22 - y; y += h; return <g key={i}><path d={poly([[-w / 2 - 2, base], [w / 2 + 2, base], [w / 2 - 2.6, top], [-w / 2 + 2.6, top]])} fill={['#e0a04a', '#dc9b46', '#d6943f', '#cc8a3a', '#c08034', '#b4752f'][i]} /><path d={`M${-w / 2 - 3.5},${base} H${w / 2 + 3.5}`} stroke="#ffe6a8" strokeWidth="2" />{Array.from({ length: 5 - Math.floor(i / 2) }, (_, k, a = 5 - Math.floor(i / 2)) => <path key={k} d={`M${(k - (a - 1) / 2) * (w / (a + 0.6))},${base - 3} v${-h * 0.5}`} stroke={k === (a - 1) / 2 ? '#4a2a14' : '#8a5524'} strokeWidth={k === (a - 1) / 2 ? 4 : 3} strokeLinecap="round" />)}</g>; })}
    <path d={`M-15,${-22 - y} Q-17,${-36 - y} 0,${-37 - y} Q17,${-36 - y} 15,${-22 - y}Z`} fill="#e8b35c" />{[-9, -4.5, 0, 4.5, 9].map((f) => <path key={f} d={`M${f},${-35 - y} v-7`} stroke="#ffe6a8" strokeWidth="1.8" strokeLinecap="round" />)}
  </g>;
}
/** Tirumala, on top of the hill where the ghat road ends: the gateway, the golden dome behind it, the lit wall and the streets around. */
function Tirumala() {
  return <g>
    <path d="M330,240 V222 H352 V214 H372 V221 H392 V210 H414 V219 H440 V240Z M588,240 V214 H606 V221 H622 V240Z" fill="#2a2430" /><path d="M337,228h4v4h-4Z M358,220h4v4h-4Z M365,227h4v4h-4Z M380,227h4v4h-4Z M398,216h4v4h-4Z M406,224h4v4h-4Z M421,225h4v4h-4Z M593,220h4v4h-4Z M600,228h4v4h-4Z M612,227h4v4h-4Z" fill={SUN} />
    <path d="M434,240 V206 H598 V240Z" fill="#c98a3c" /><path d="M432,206 H600" stroke="#ffe6a8" strokeWidth="3" /><path d="M446,240 V214 M462,240 V214 M478,240 V214 M560,240 V214 M576,240 V214 M590,240 V214" stroke="#8a5524" strokeWidth="4" />
    <path d="M556,206 V190 H590 V206Z" fill="#e0a83a" /><path d="M558,190 Q554,166 573,156 Q592,166 588,190Z" fill="#ffd23f" /><path d="M564,188 Q562,170 572,160" fill="none" stroke="#fff6d0" strokeWidth="2.5" strokeLinecap="round" /><path d="M573,156 V144 M555,190 H591" stroke="#fff0c2" strokeWidth="2.6" strokeLinecap="round" />
    <Gopuram x={458} y={232} s={0.5} /><Gopuram x={514} y={232} s={0.92} />
  </g>;
}

const REAR = '682 715'; // where the back tyre meets the road
const LAYER = 'absolute inset-0 h-full w-full overflow-visible';
const SHEET = { viewBox: '0 0 1600 760', preserveAspectRatio: 'xMidYMax slice', className: LAYER } as const;

export function NightRoad() {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [revved, setRevved] = useState(false);
  const awake = useInView(box, { amount: 0.45, once: true }); // the engine turns over as he comes into view
  const { scrollYProgress } = useScroll({ target: box, offset: ['start end', 'end end'] });
  const k = reduced ? 0 : 1;
  const sky = useTransform(scrollYProgress, [0, 1], [-70 * k, 0]), far = useTransform(scrollYProgress, [0, 1], [-34 * k, 0]), near = useTransform(scrollYProgress, [0, 1], [46 * k, 0]);

  /** Twist it: the front wheel comes up, the back one spins, and the smoke rolls off behind. */
  const busy = useRef(false);
  const rev = () => {
    if (busy.current) return;
    busy.current = true; setRevved(true);
    const q = gsap.utils.selector(box.current), tl = gsap.timeline({ onComplete: () => { busy.current = false; } });
    tl.fromTo(q('.nr-flare'), { opacity: 1 }, { opacity: 0, duration: 1.6, ease: 'power2.in' }, 0);
    if (reduced) return;
    tl.fromTo(q('.nr-spin'), { rotation: 0 }, { rotation: 1800, svgOrigin: '0 0', duration: 2.1, ease: 'power3.out' }, 0)
      .to(q('.nr-lift'), { rotation: (i) => (i ? -8 : 8), svgOrigin: REAR, duration: 0.42, ease: 'power2.out' }, 0.12) // first one is the reflection
      .to(q('.nr-lift'), { rotation: 0, svgOrigin: REAR, duration: 0.75, ease: 'bounce.out' }, 0.62)
      .fromTo(q('.nr-fire'), { opacity: 1, scale: 0.4 }, { opacity: 0, scale: 1.3, svgOrigin: '702 640', duration: 0.16, repeat: 3, repeatDelay: 0.09 }, 0.05);
    q('.nr-smoke circle').forEach((c, i) => {
      const far = 0.35 + ((i * 7) % 10) / 14;
      tl.fromTo(c, { x: 0, y: 0, scale: 0.3, opacity: 0.9, transformOrigin: '50% 50%' }, { x: -420 * far, y: -20 - 150 * far * ((i * 3) % 5) / 4, scale: 1.4 + far * 1.8, duration: 1.3 + far * 1.2, ease: 'power2.out' }, 0.02 + i * 0.045)
        .to(c, { opacity: 0, duration: 0.9, ease: 'power1.in' }, 0.5 + far * 0.7 + i * 0.045);
    });
  };

  return (
    <div ref={box} className="relative isolate h-[104vw] max-h-[920px] min-h-[380px] overflow-hidden bg-[#0a0d17] md:h-[54vw]">
      <motion.svg {...SHEET} style={{ y: sky }} aria-hidden>
        <rect y="-120" width="1600" height="880" fill="#0a0d17" /><path d="M0,96 Q420,72 820,104 T1600,84 V760 H0Z" fill="#0e1322" /><path d="M0,172 Q380,196 760,168 T1600,182 V760 H0Z" fill="#131a2e" /><path d="M0,240 Q500,222 900,246 T1600,232 V760 H0Z" fill="#1a233b" />
        <path d={STARS.faint} fill="#8f98b5" /><path d={STARS.bright} fill={CREAM} />{STARS.wink.map(([x, y], i) => <path key={i} className="lamp" style={{ animationDelay: `${i * -0.7}s` }} d={`M${x},${y - 5} L${x + 1.2},${y - 1.2} L${x + 5},${y} L${x + 1.2},${y + 1.2} L${x},${y + 5} L${x - 1.2},${y + 1.2} L${x - 5},${y} L${x - 1.2},${y - 1.2}Z`} fill={CREAM} />)}
        <g transform="translate(-176 30)"><circle cx="1290" cy="112" r="118" fill="#1c2540" opacity="0.6" /><circle cx="1290" cy="112" r="80" fill="#27324f" opacity="0.7" /><circle cx="1290" cy="112" r="46" fill="#f3ecd9" /><path d="M1290,66 a46,46 0 0 1 0,92 a60,60 0 0 0 14,-46 a60,60 0 0 0 -14,-46Z" fill="#fffaf0" /><g fill="#d9cfb6"><circle cx="1274" cy="98" r="9" /><circle cx="1296" cy="126" r="6" /><circle cx="1268" cy="124" r="4" /><circle cx="1303" cy="92" r="4.5" /></g>
        <path d="M1120,146 q60,-14 118,-6 q40,-12 92,-2 q58,-6 104,8 q-70,6 -120,3 q-56,9 -98,1 q-52,4 -96,-4Z" fill="#2b3654" /><path d="M1176,140 q30,-6 62,0 q40,-11 88,-2 q30,-3 58,2" fill="none" stroke="#7f8cad" strokeWidth="2" strokeLinecap="round" /></g><path d="M250,120 q70,-12 130,-3 q60,-9 122,4 q-80,7 -128,3 q-66,6 -124,-4Z" fill="#161e34" />
      </motion.svg>

      <motion.svg {...SHEET} style={{ y: far }} aria-hidden>
        {/* the temple's lights on the sky */}
        <circle cx="520" cy="188" r="178" fill="#2b2a3a" opacity="0.6" /><circle cx="520" cy="188" r="124" fill="#4a3a38" opacity="0.65" /><circle cx="520" cy="188" r="80" fill="#6e4f36" opacity="0.6" />
        <path d={under(FAR)} fill="#202b46" />{FAR_ROCK.map((c, i) => <g key={i}><path d={c.dark} fill="#182137" /><path d={c.lit} fill="#33415f" /></g>)}<path d={along(FAR)} fill="none" stroke="#66779c" strokeWidth="2" />
        {/* the town's own glow on the haze */}
        <path d="M560,520 Q700,430 1120,424 T1640,470 V620 H560Z" fill="#2c2a3c" /><path d="M700,540 Q840,474 1120,466 T1560,520 V620 H700Z" fill="#43343c" />
        <path d={under(MID)} fill="#161d30" opacity="0.94" /><path d={MID_ROCK.dark} fill="#101626" /><path d={MID_ROCK.lit} fill="#2a3652" /><path d={along(MID)} fill="none" stroke="#5a6b90" strokeWidth="2" /><path d={MID_SCRUB} fill="#10172a" />
      </motion.svg>

      <svg {...SHEET} aria-hidden>
        {/* Tirupati */}
        <path d="M600,560 Q760,478 1120,470 T1620,540 V640 H600Z" fill="#4b3639" opacity="0.75" /><path d={TOWN.far} fill={WARM} opacity="0.75" /><path d={TOWN.back} fill="#2a2430" /><path d={TOWN.front} fill="#1b1824" /><path d={TOWN.tanks} fill="#14121b" /><path d={TOWN.wires} stroke="#14121b" strokeWidth="1.6" fill="none" />
        <path d={TOWN.win} fill={SUN} /><path d={TOWN.win2} fill="#ff9a56" /><path d="M620,602 H1620" stroke="#ffcf7a" strokeWidth="3" strokeDasharray="3 23" strokeLinecap="round" />
        {/* the hill in front, the temple on top of it, and the way up */}
        <Tirumala /><path d={under(HILL)} fill="#10141f" /><path d={HILL_ROCK.dark} fill="#0b0e17" /><path d={HILL_ROCK.lit} fill="#28324a" /><path d={along(HILL)} fill="none" stroke="#7483a5" strokeWidth="2.2" /><path d={HILL_SCRUB} fill="#0b0e16" stroke="#1b2333" strokeWidth="1.1" />
        <path d={ROAD.wall} fill="#4a4338" /><path d={ROAD.tar} fill="#2f3038" /><path d={ROAD.kerb} fill="#d9d2c1" />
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

        {/* wet tar gives the bike back; lamp in front, tail light behind, shadow underneath */}
        <g className="nr-lift" opacity="0.2"><use href="#night-bike" transform="translate(560 1040) scale(0.74 -0.74)" /></g>
        <g className={awake && !reduced ? 'nr-start' : ''} opacity={awake || reduced ? 1 : 0}>
          {!reduced && [[1110, 540, 0], [1210, 620, -1.6], [1290, 590, -3], [1410, 650, -0.8], [1160, 580, -2.4]].map(([x, y, d], i) => <circle key={i} className="moth" style={{ animationDelay: `${d}s` }} cx={x} cy={y} r="2.4" fill={CREAM} />)}
          <g className="nr-lift"><path d="M1010,476 L1700,588 V800 H1260 L1010,508Z" fill="#fff0c2" opacity="0.07" /><path d="M1010,480 L1700,630 V780 H1330 L1010,504Z" fill="#fff0c2" opacity="0.09" /><path d="M1010,484 L1700,672 V760 H1430 L1010,500Z" fill="#fff0c2" opacity="0.12" /></g>
          <ellipse cx="1390" cy="722" rx="300" ry="26" fill="#fff0c2" opacity="0.14" /><ellipse cx="1370" cy="722" rx="190" ry="16" fill="#fff0c2" opacity="0.2" />
          <ellipse cx="560" cy="722" rx="150" ry="13" fill="#e8322b" opacity="0.24" />
          <g className="nr-flare" opacity="0"><g className="nr-lift"><path d="M1010,470 L1700,560 V800 H1230 L1010,512Z" fill="#fff0c2" opacity="0.2" /></g><ellipse cx="560" cy="722" rx="230" ry="20" fill="#ff4a30" opacity="0.4" /></g>
        </g>
        <path d="M600,714 Q820,700 1052,714 Q1080,722 1040,726 Q820,736 612,726 Q580,720 600,714Z" fill="#07070a" opacity="0.8" />
      </svg>

      <svg viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" className={`${LAYER} pointer-events-none`}>
        <svg x="446" y="586" width="82" height="103" viewBox="0 0 120 150"><Stone km={0} name="TIRUPATI" /></svg>
        <g className={awake && !reduced ? 'nr-idle' : ''}>
          <g className="nr-lift">
              <g transform="translate(560 390) scale(0.74)" filter="url(#edge)" role="button" aria-label="Rev the engine" tabIndex={0} className="pointer-events-auto cursor-pointer" data-cursor="none"
                onClick={rev} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rev(); } }}>
                <g id="night-bike"><Triumph outline={false} lamp={awake || !!reduced} wheel={(i) => (i ? {} : { className: 'nr-spin' })} /></g>
                {/* the moon sliding over the tank */}
                {!reduced && <g clipPath="url(#tank)"><path className="nr-glint" d="M300,90 h26 l-40,140 h-26Z M338,90 h9 l-40,140 h-9Z" fill="#fff" opacity="0.6" /></g>}
              </g>
            <g opacity={awake || reduced ? 1 : 0}><circle cx="1012" cy="486" r="40" fill="#fff0c2" opacity="0.16" /><circle cx="1012" cy="486" r="24" fill="#fff0c2" opacity="0.25" /><circle cx="664" cy="520" r="20" fill="#e8322b" opacity="0.3" /></g>
            <g className="nr-flare" opacity="0"><circle cx="1012" cy="486" r="66" fill="#fff0c2" opacity="0.35" /><circle cx="664" cy="520" r="36" fill="#ff4a30" opacity="0.55" /></g>
            <path className="nr-fire" opacity="0" d="M706,640 L676,628 L686,640 L652,642 L686,648 L672,660Z" fill="#ff9a3c" stroke="#ffe6a8" strokeWidth="3" strokeLinejoin="round" />
          </g>
        </g>
        {awake && !reduced && <g fill="#aab3c9">{[0, 1, 2, 3].map((i) => <circle key={i} className="nr-puff" style={{ animationDelay: `${i * -0.6}s` }} cx="698" cy="636" r="13" />)}</g>}
        <g className="nr-smoke">{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={672 - (i % 4) * 7} cy={704 - (i % 3) * 5} r={24 + (i % 5) * 5} fill={['#7a839e', '#6a738e', '#7a839e', '#8a93ad'][i % 4]} opacity="0" />)}</g>
        <g className="f-hand" fill={CREAM} fontSize="25" style={{ opacity: awake && !revved ? 1 : 0, transition: 'opacity .15s' }} aria-hidden>
          <text x="650" y="448">go on, twist it</text><path d="M742,460 q22,14 28,40 m-13,-9 l13,12 8,-16" fill="none" stroke={CREAM} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}
