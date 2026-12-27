/* The ride: his Triumph Speed 400, drawn from his own photo of it, and the flat-topped hills above Tirupati it climbs. All drawn here, no stock art. */
import type { ReactNode, Ref } from 'react';
import type { HillInks } from './content';

const INK = '#12100e', CREAM = '#f1eada', RED = '#d5251f', STEEL = '#a9a294', GOLD = '#c98f2b', RUBBER = '#1d1a17';

/** Ink that isn't quite straight. Used on every drawing, so nothing looks machine-made. */
export function RoughDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
      <filter id="rough" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="3.2" /></filter>
      <filter id="rough-type" x="-2%" y="-4%" width="104%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="9" /><feDisplacementMap in="SourceGraphic" scale="1.3" /></filter>
      {/* a clean cream line around a whole drawing, so dark parts stay readable at night */}
      <filter id="edge" x="-3%" y="-3%" width="106%" height="106%"><feMorphology in="SourceAlpha" operator="dilate" radius="1.7" result="fat" /><feFlood floodColor="#9aa3b8" /><feComposite in2="fat" operator="in" result="line" /><feMerge><feMergeNode in="line" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    </svg>
  );
}

/** One cast wheel, centred on 0,0 so it can be spun. */
function Wheel({ disc }: { disc?: boolean }) {
  return <>
    <circle r="103" fill={RUBBER} /><circle r="103" fill="none" stroke={INK} strokeWidth="4" />
    {Array.from({ length: 34 }, (_, i) => <path key={i} d="M0,-102 L4,-93" stroke="#4a453d" strokeWidth="2.5" transform={`rotate(${(i * 360) / 34 + (i % 3)})`} />)}
    <circle r="76" fill={INK} stroke="#6b665e" strokeWidth="5" /><g fill="none" stroke="#e8322b" strokeWidth="3.5"><path d="M-30,-74 A80,80 0 0 1 14,-79 M66,45 A80,80 0 0 1 34,72 M-62,50 A80,80 0 0 1 -79,14" /></g>
    {[0, 72, 144, 216, 288].map((a) => <path key={a} d="M-5,-14 L-19,-72 L-12,-73 L0,-24 L12,-73 L19,-72 L5,-14Z" fill="#4a4641" stroke={INK} strokeWidth="2" transform={`rotate(${a})`} />)}
    <circle r={disc ? 44 : 30} fill="none" stroke={CREAM} strokeWidth={disc ? 10 : 5} opacity="0.7" />
    {disc && Array.from({ length: 16 }, (_, i) => <circle key={i} cy={i % 2 ? -46 : -41} r="1.9" fill={INK} transform={`rotate(${i * 22.5})`} />)}
    <circle r="17" fill={STEEL} stroke={INK} strokeWidth="3" /><circle r="7" fill={INK} />
  </>;
}

/** Side view, facing right, on an 800 × 440 sheet; the tyres stand on y = 439. `wheel` lets a scene own the spinning. */
export function Triumph({ wheel, rider, outline = true, lamp = true }: { wheel?: (i: 0 | 1) => { ref?: Ref<SVGGElement>; className?: string; 'data-p'?: string }; rider?: ReactNode; outline?: boolean; lamp?: boolean }) {
  const line = { stroke: INK, strokeWidth: 3.4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
  return (
    <g>
      {/* a cream edge keeps the bike readable on a dark page */}
      {outline && <g fill="none" stroke={CREAM} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="165" cy="336" r="103" /><circle cx="637" cy="336" r="103" />
        <path d="M112,232 L146,164 L212,160 L304,190 L366,184 L386,130 Q440,104 510,122 L536,108 L474,96 M540,122 L604,262 M590,96 a34,37 0 1 1 0,74 a34,37 0 1 1 0,-74 M463,48 a18,18 0 1 1 0,36 a18,18 0 1 1 0,-36 M320,398 H470 L506,290" />
      </g>}

      <g transform="translate(165 336)"><g {...wheel?.(0)}><Wheel /></g></g>
      <g transform="translate(637 336)"><g {...wheel?.(1)}><Wheel disc /></g></g>

      {/* swingarm, shock, frame */}
      <path d="M158,326 L338,306 L344,336 L160,348Z" fill={STEEL} {...line} /><path d="M176,336 L322,322" stroke={INK} strokeWidth="2" opacity="0.6" />
      <path d="M318,226 L300,308" stroke={INK} strokeWidth="24" /><path d="M318,226 L300,308" stroke={RED} strokeWidth="14" strokeDasharray="5 5" />
      <path d="M522,150 L500,250 L482,352 M520,158 L390,204 L330,320 L352,372 H470 M388,204 L210,186" fill="none" stroke={INK} strokeWidth="15" strokeLinejoin="round" /><path d="M522,150 L500,250 M330,320 L388,206 L214,187" fill="none" stroke="#3a352e" strokeWidth="6" />

      {/* the single: radiator, finned barrel, head, cases */}
      <path d="M494,204 L516,208 L502,296 L480,290Z" fill="#2b2722" {...line} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${497 - i * 2},${216 + i * 11} l14,2.5`} stroke={STEEL} strokeWidth="2" />)}
      <path d="M394,286 L386,214 L446,204 L462,276Z" fill="#37322b" {...line} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${384 + i * 1.3},${226 + i * 8.5} L${456 + i * 1.6},${215 + i * 8.5}`} stroke={i % 2 ? STEEL : CREAM} strokeWidth="2.6" />)}
      <path d="M380,222 L388,196 L444,188 L452,212Z" fill={STEEL} {...line} />
      <path d="M340,300 Q338,284 360,282 L464,272 Q486,276 486,300 L480,346 Q474,372 446,374 H372 Q344,372 342,346Z" fill="#2b2722" {...line} />
      <circle cx="396" cy="326" r="37" fill="#4b443a" {...line} /><circle cx="396" cy="326" r="25" fill="none" stroke={STEEL} strokeWidth="3" />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx="396" cy="294.5" r="2.6" fill={CREAM} transform={`rotate(${a} 396 326)`} />)}
      <circle cx="456" cy="322" r="19" fill="#4b443a" {...line} />

      {/* header sweeps down and back into a stubby upswept can */}
      <path d="M450,222 Q500,226 498,278 Q494,356 470,380 Q456,392 420,391 L318,388" fill="none" stroke={INK} strokeWidth="23" strokeLinecap="round" /><path d="M450,222 Q500,226 498,278 Q494,356 470,380 Q456,392 420,391 L318,388" fill="none" stroke="#3b3733" strokeWidth="14" strokeLinecap="round" /><path d="M458,221 Q505,230 502,280 Q500,340 480,368" fill="none" stroke="#8b8579" strokeWidth="2.5" />
      <path d="M326,400 L320,374 L236,322 Q222,315 215,327 L211,336 Q207,346 217,353 L300,398Z" fill="#26221d" {...line} /><path d="M313,380 L236,332" stroke={STEEL} strokeWidth="3.5" /><path d="M214,328 l-15,-9 M211,341 l-15,-9" stroke={INK} strokeWidth="11" strokeLinecap="round" /><path d="M214,328 l-14,-8 M211,341 l-14,-8" stroke={STEEL} strokeWidth="5" strokeLinecap="round" />
      <path d="M344,372 L322,380 M336,366 h-22" stroke={INK} strokeWidth="8" strokeLinecap="round" />

      {/* tail, plate, side panel, seat */}
      <path d="M150,178 L118,232 L108,228 L130,176Z" fill={INK} /><path d="M118,214 l-18,30 l22,10 l12,-30Z" fill={CREAM} {...line} strokeWidth="2.5" />
      <path d="M130,168 L150,158 L162,184 L136,188Z" fill="#e8322b" {...line} />
      <path d="M296,206 L382,202 L364,266 L322,270Z" fill={INK} {...line} stroke={STEEL} strokeWidth="2.5" /><path d="M304,214 L374,210 L368,232 L312,235Z" fill="#d9d5cc" stroke={INK} strokeWidth="2.5" /><text x="340" y="228" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK} transform="rotate(-3 340 224)" style={{ fontFamily: 'Inter' }}>400</text>
      <path d="M214,190 L150,180 Q124,172 132,156 Q142,144 166,150" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" /><path d="M214,190 L150,180 Q124,172 132,156 Q142,144 166,150" fill="none" stroke="#5a554d" strokeWidth="4" strokeLinecap="round" />
      <path d="M150,160 Q180,146 220,156 Q258,174 306,178 Q344,178 372,172 L378,206 Q330,216 290,208 L164,188Z" fill="#23211f" {...line} /><path d="M160,166 Q190,156 220,164 Q262,184 310,187 L366,182" fill="none" stroke="#77716a" strokeWidth="2.5" /><path d="M176,162 l5,22 M194,159 l6,27 M212,161 l7,28 M230,169 l6,24" stroke="#4a4641" strokeWidth="2.5" />

      {/* the tank: red nose, black slash, white where the knees go */}
      <clipPath id="tank"><path d="M356,192 Q360,146 392,128 Q440,104 504,120 Q532,130 534,158 Q534,184 500,198 Q440,214 372,210 Q354,208 356,192Z" /></clipPath>
      <g clipPath="url(#tank)"><rect x="340" y="90" width="210" height="140" fill="#d5251f" /><path d="M340,90 H420 L398,230 H340Z" fill="#f4f0e6" /><path d="M416,90 H440 L416,230 H392Z" fill="#1c1b1a" /><path d="M340,186 H550 V230 H340Z" fill={INK} opacity="0.2" /><path d="M400,130 Q450,108 512,126 L520,134 Q450,118 398,140Z" fill="#fff" opacity="0.55" />
        <path d="M446,148 Q484,160 522,146 M452,160 L470,192 M516,158 L494,192" fill="none" stroke={CREAM} strokeWidth="4" strokeLinecap="round" /></g>
      <path d="M356,192 Q360,146 392,128 Q440,104 504,120 Q532,130 534,158 Q534,184 500,198 Q440,214 372,210 Q354,208 356,192Z" fill="none" {...line} strokeWidth="4" /><path d="M412,113 q18,-8 36,-2 v5 h-36Z" fill={STEEL} {...line} strokeWidth="2.5" />

      {/* fork, guard, lamp, bars, bar-end mirror */}
      <path d="M637,336 L598,250" stroke={INK} strokeWidth="19" strokeLinecap="round" /><path d="M637,336 L598,250" stroke={STEEL} strokeWidth="11" strokeLinecap="round" />
      <path d="M606,268 L541,122" stroke={INK} strokeWidth="27" /><path d="M606,268 L541,122" stroke={GOLD} strokeWidth="19" /><path d="M611,264 L547,120" stroke={CREAM} strokeWidth="2.5" opacity="0.65" />
      <path d="M548,262 Q584,222 640,222 Q704,226 744,284 L732,290 Q696,238 640,234 Q592,234 560,272Z" fill="#85878b" {...line} /><path d="M572,250 Q604,228 640,228 Q676,230 702,246" fill="none" stroke="#c6c8ca" strokeWidth="3" strokeLinecap="round" />
      <path d="M612,300 l26,-10 l8,24 l-24,12Z" fill="#34302b" {...line} /><path d="M591,218 l9,20" stroke="#ff6a2b" strokeWidth="7" strokeLinecap="round" />
      <path d="M548,142 L572,130 M552,164 L574,152" stroke={INK} strokeWidth="9" /><path d="M604,98 Q566,100 564,133 Q566,166 604,168Z" fill={INK} {...line} strokeWidth="5" /><ellipse cx="605" cy="133" rx="16" ry="35" fill={lamp ? '#fff3c4' : STEEL} stroke={STEEL} strokeWidth="5" /><path d="M605,133 L598,106 M605,133 H619 M605,133 L598,161" stroke={lamp ? INK : '#5a554d'} strokeWidth="4" opacity="0.6" />
      <path d="M548,96 q16,-14 32,-2 l-6,16 h-26Z" fill={INK} {...line} stroke={STEEL} strokeWidth="2.5" />
      <path d="M544,116 L520,102 L474,98" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" /><path d="M544,116 L520,102 L500,100" fill="none" stroke="#d5d1c7" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="M500,100 L468,97" stroke="#2f2c29" strokeWidth="13" strokeLinecap="round" />
      <path d="M467,97 L464,82" stroke={INK} strokeWidth="5" /><circle cx="463" cy="66" r="18" fill="#23211f" stroke={INK} strokeWidth="3" /><circle cx="463" cy="66" r="9" fill="#a9a59c" />
      {rider}
    </g>
  );
}

/** A road that climbs in hairpins: tar, a worn centre line, and the painted kerb stones on its outer edge. */
function Ghat({ d, w, tar, kerb }: { d: string; w: number; tar: string; kerb: string }) {
  return <g fill="none" strokeLinejoin="round">
    <path d={d} stroke={INK} strokeWidth={w + 7} transform={`translate(0 ${w * 0.28})`} />
    <path d={d} stroke={kerb} strokeWidth={w + 4} strokeDasharray={`${w * 0.5} ${w * 0.55}`} />
    <path d={d} stroke={tar} strokeWidth={w - 1} />
    <path d={d} stroke={kerb} strokeWidth={Math.max(1, w * 0.06)} strokeDasharray={`${w * 0.6} ${w * 0.9}`} opacity="0.6" />
  </g>;
}

/** Seeded, so the hill looks drawn once by a person and not rolled anew on every visit. */
const wobble = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
/** Short brush marks falling down a cliff face between two heights. */
function Cliff({ x0, x1, y, h, ink, n, seed }: { x0: number; x1: number; y: (x: number) => number; h: number; ink: string; n: number; seed: number }) {
  return <g stroke={ink} strokeLinecap="round" fill="none">
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + ((i + wobble(seed + i) * 0.9) / n) * (x1 - x0), top = y(x) + wobble(seed * 3 + i) * h * 0.35, len = h * (0.25 + wobble(seed * 7 + i) * 0.7);
      return <path key={i} d={`M${x},${top} q${wobble(i) * 8 - 4},${len * 0.5} ${wobble(i + 9) * 10 - 5},${len}`} strokeWidth={1.5 + wobble(seed + i * 5) * 4} />;
    })}
  </g>;
}


/** The hills above Tirupati: long flat tops, a cliff band under the rim, forest below, and the road going up. 1600 × 900. */
export function Hills({ ink, layer }: { ink: HillInks; layer: 'far' | 'mid' }) {
  if (layer === 'far') return <g>
    <path d="M0,470 L70,452 L118,408 L170,398 L420,392 L468,402 L520,440 L600,452 L668,430 L712,378 L760,366 L1090,360 L1140,372 L1192,418 L1290,436 L1350,404 L1400,396 L1600,390 V900 H0Z" fill={ink.far} />
    <Cliff x0={128} x1={470} y={() => 402} h={46} ink={ink.mid} n={34} seed={2} /><Cliff x0={716} x1={1150} y={() => 372} h={52} ink={ink.mid} n={44} seed={5} /><Cliff x0={1362} x1={1600} y={() => 402} h={40} ink={ink.mid} n={22} seed={8} />
  </g>;
  return <g transform="translate(1600 0) scale(-1 1)">
    <path d="M0,520 L150,500 L236,508 L300,560 L420,590 L560,582 L700,540 L790,470 L842,452 L1240,444 L1330,456 L1402,512 L1500,540 L1600,536 V900 H0Z" fill={ink.mid} />
    <Cliff x0={796} x1={1350} y={(x) => 456 + Math.max(0, (820 - x) * 0.5)} h={74} ink={ink.cut} n={62} seed={11} /><Cliff x0={10} x1={250} y={() => 512} h={44} ink={ink.cut} n={24} seed={13} />
    <g transform="translate(-170 0)"><Ghat d="M1800,730 L1460,690 Q1300,668 1180,676 Q1090,684 1100,656 Q1108,634 1210,632 L1330,622 Q1392,612 1372,596 Q1350,582 1240,588 L1110,592 Q1040,592 1056,570 Q1070,554 1150,550 L1200,546 Q1262,536 1226,508 L1188,450" w={13} tar={ink.tar} kerb={ink.kerb} /></g>
  </g>;
}

/** A coconut palm, standing on x, y. */
export function Palm({ x, y, s, lean, ink = '#0a0b10' }: { x: number; y: number; s: number; lean: number; ink?: string }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={ink} strokeLinecap="round">
    <path d={`M0,0 Q${lean * 0.2},-60 ${lean},-112`} strokeWidth="6" />
    {[-168, -142, -112, -70, -40, -12, 14].map((a, i) => { const t = (a * Math.PI) / 180, l = 44 + (i % 3) * 6, ex = lean + Math.cos(t) * l, ey = -112 + Math.sin(t) * l * 0.6 + 20; return <g key={a}><path d={`M${lean},-112 Q${lean + Math.cos(t) * l * 0.6},${-126 + Math.sin(t) * l * 0.7} ${ex},${ey}`} strokeWidth="4" />{[0.45, 0.65, 0.85].map((k) => <path key={k} d={`M${lean + (ex - lean) * k},${-118 + (ey + 112) * k * 0.7} l${Math.cos(t) * 5},14`} strokeWidth="3.4" />)}</g>; })}
  </g>;
}

/** An Indian kilometre stone: yellow cap for a national highway, black lettering, chipped edges. */
export function Stone({ km, name, className }: { km: number | string; name: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden>
      <g filter="url(#rough)">
        <path d="M10,146 V56 Q12,8 60,6 Q108,8 110,56 V146Z" fill="#f1eada" stroke={INK} strokeWidth="4" />
        <path d="M10,62 V56 Q12,8 60,6 Q108,8 110,56 V62Z" fill="#ffd23f" stroke={INK} strokeWidth="4" />
        <path d="M18,132 l10,3 M92,120 l8,6 M24,74 l5,7" stroke="#a9a294" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g textAnchor="middle" fontWeight="800" fill={INK} style={{ fontFamily: 'Inter' }}>
        <text x="60" y="50" fontSize="32">{km}</text>
        <text x="60" y="92" fontSize="19" textLength={name.length > 6 ? 80 : undefined} lengthAdjust="spacingAndGlyphs">{name}</text>
        <path d="M34,101 H86" stroke={INK} strokeWidth="2.5" /><text x="60" y="124" fontSize="17">km</text>
      </g>
    </svg>
  );
}
