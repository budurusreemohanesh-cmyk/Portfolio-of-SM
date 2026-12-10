/* Hand-built engraved line art (all original SVG). */
import type { CSSProperties } from 'react';

/** Mount once: hatch patterns referenced as url(#h-*) by every illustration. */
export function HatchDefs() {
  const line = (id: string, gap: number, w: number, rot: number, color = 'var(--ink)') => (
    <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform={`rotate(${rot})`}>
      <line x1="0" y1="0" x2="0" y2={gap} style={{ stroke: color }} strokeWidth={w} />
    </pattern>
  );
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
      <defs>
        {line('h-light', 9, 1, 35)}
        {line('h-mid', 5, 1.1, 35)}
        {line('h-dense', 3.2, 1.2, 35)}
        {line('h-vert', 4, 1.4, 0)}
        {line('h-paper', 6, 1, -30, '#f1eada')}
        {line('h-coral', 5, 1.4, 35, '#e8322b')}
        {line('h-mag', 8, 1.3, 35, '#e8322b')}
        {line('h-cyan', 7, 1, -35, '#19c6ff')}
      </defs>
    </svg>
  );
}

/** Seal used by the preloader + nav. */
export function Emblem({ size = 220, style }: { size?: number; style?: CSSProperties }) {
  const rays = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} style={style} aria-hidden>
      <defs>
        <path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="0.6" />
      <text fontSize="8.4" letterSpacing="3.2" fill="currentColor" style={{ fontFamily: 'Inter', fontWeight: 600 }}>
        <textPath href="#ring">BUDURU SREE MOHANESH · BUILT LINE BY LINE · EST. 2023 ·</textPath>
      </text>
      <circle cx="100" cy="100" r="66" fill="none" stroke="currentColor" strokeWidth="0.8" />
      {rays.map((a) => (
        <line key={a} x1="100" y1="40" x2="100" y2="46" stroke="currentColor" strokeWidth="0.8" transform={`rotate(${a} 100 100)`} />
      ))}
    </svg>
  );
}

/** Rolling engraved hills — each layer is its own SVG so it can parallax. */
export function Hill({ layer, fill, className, style }: { layer: keyof typeof HILLS; fill: string; className?: string; style?: CSSProperties }) {
  const d = HILLS[layer];
  return (
    <svg viewBox="0 0 1600 400" preserveAspectRatio="none" className={className} style={style} aria-hidden>
      <path d={d} fill="var(--paper)" />
      <path d={d} fill={fill} />
      <path d={d} fill="none" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}
const HILLS = {
  back: 'M0,220 C200,120 380,180 560,140 C760,95 900,170 1100,120 C1300,70 1450,140 1600,110 L1600,400 L0,400Z',
  mid: 'M0,260 C160,200 320,250 520,210 C720,170 860,250 1060,220 C1260,190 1420,240 1600,200 L1600,400 L0,400Z',
  front: 'M0,300 C220,250 420,320 640,280 C860,240 1040,320 1260,290 C1400,270 1500,300 1600,290 L1600,400 L0,400Z',
};

/** Ink cloud bank: two rows of billowing puffs, outlined as one silhouette, shaded underneath. */
const PUFF_ROWS = [
  [[60, 120, 70], [170, 95, 90], [300, 120, 75], [420, 85, 100], [560, 115, 80], [690, 90, 95], [830, 120, 75], [960, 80, 105], [1110, 115, 85], [1240, 90, 95], [1380, 118, 80], [1520, 92, 95]],
  [[0, 190, 80], [130, 175, 95], [280, 195, 85], [410, 170, 105], [560, 192, 90], [700, 172, 100], [850, 195, 85], [990, 168, 110], [1140, 192, 90], [1290, 172, 100], [1440, 195, 85], [1590, 178, 95]],
];
export function Clouds({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice" className={className} style={style} aria-hidden>
      {PUFF_ROWS.map((row, ri) => (
        <g key={ri}>
          {/* outline pass then fill pass → only the merged silhouette keeps an edge */}
          {row.map(([x, y, r], i) => <circle key={`o${i}`} cx={x} cy={y} r={r + 2.5} fill="var(--ink)" />)}
          {row.map(([x, y, r], i) => <circle key={`f${i}`} cx={x} cy={y} r={r} fill="var(--paper)" />)}
          {row.map(([x, y, r], i) => <circle key={`s${i}`} cx={x + r * 0.12} cy={y + r * 0.3} r={r * 0.62} fill={ri ? 'url(#h-light)' : 'url(#h-mid)'} opacity="0.55" />)}
          {row.map(([x, y, r], i) => (
            <path key={`c${i}`} d={`M${x - r * 0.62},${y - r * 0.05} a${r * 0.7},${r * 0.7} 0 0,1 ${r * 0.9},${-r * 0.42}`} fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
          ))}
        </g>
      ))}
      <rect x="0" y="232" width="1600" height="40" fill="var(--paper)" />
    </svg>
  );
}

/** Big engraved sun / moon disc. */
export function Disc({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="-100 -100 600 600" className={className} style={style} aria-hidden>
      {/* engraved sunburst: alternating long / short rays */}
      {Array.from({ length: 72 }, (_, i) => (
        <line key={i} x1="200" y1={i % 2 ? -40 : -90} x2="200" y2="0" stroke="var(--ink)" strokeWidth={i % 2 ? 0.8 : 1.4} opacity={i % 2 ? 0.35 : 0.6} transform={`rotate(${i * 5} 200 200)`} />
      ))}
      <defs>
        <pattern id="sun-dots-s" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="4.5" cy="4.5" r="1.3" fill="#2b0f0c" /></pattern>
        <pattern id="sun-dots-l" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="4.5" cy="4.5" r="2.6" fill="#2b0f0c" /></pattern>
        <pattern id="sun-halo" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="5.5" cy="5.5" r="1.8" fill="#e8322b" /></pattern>
        <clipPath id="sun-clip"><circle cx="200" cy="200" r="190" /></clipPath>
      </defs>
      {/* printed halo: a ring of magenta dots instead of a glow */}
      <circle cx="200" cy="200" r="246" fill="none" stroke="url(#sun-halo)" strokeWidth="34" opacity="0.6" />
      <circle cx="200" cy="200" r="206" fill="none" stroke="var(--ink)" strokeWidth="1" opacity="0.5" />
      {/* misprinted plates */}
      <circle cx="191" cy="205" r="190" fill="none" stroke="#19c6ff" strokeWidth="5" opacity="0.8" />
      {/* three flat ink bands, then a halftone that steps heavier toward the horizon */}
      <g clipPath="url(#sun-clip)">
        <rect x="0" y="0" width="400" height="150" fill="#ffd23f" />
        <rect x="0" y="150" width="400" height="92" fill="#e8322b" />
        <rect x="0" y="242" width="400" height="160" fill="#9c1b15" />
        <rect x="0" y="196" width="400" height="46" fill="url(#sun-dots-s)" />
        <rect x="0" y="242" width="400" height="160" fill="url(#sun-dots-l)" opacity="0.8" />
      </g>
      <g clipPath="url(#sun-clip)" fill="#2b0f0c">
        {[262, 292, 318, 340, 358, 372].map((y, i) => <rect key={y} x="0" y={y} width="400" height={4 + i * 1.6} />)}
      </g>
      <circle cx="200" cy="200" r="190" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
    </svg>
  );
}

/** Sree seen from behind: swept hair, band-collar shirt, rim-lit by the screen. */
export function Figure({ className, style }: { className?: string; style?: CSSProperties }) {
  const body = 'M150,52 C190,52 212,80 210,116 C208,144 196,162 178,172 L180,194 C236,204 284,236 296,340 L4,340 C16,236 64,204 120,194 L122,172 C104,162 92,144 90,116 C88,80 110,52 150,52Z';
  return (
    <svg viewBox="0 0 300 340" className={className} style={style} aria-hidden>
      <path d={body} fill="#12100e" stroke="#f1eada" strokeWidth="2" strokeOpacity="0.55" />
      <path d="M94,100 C88,76 108,52 140,50 C168,48 196,58 204,84 C206,92 205,100 202,108 C190,82 170,70 148,70 C124,70 104,82 94,100Z" fill="#12100e" stroke="#f1eada" strokeWidth="1.5" strokeOpacity="0.45" />
      <path d="M118,62 C140,54 168,56 190,70" fill="none" stroke="#f1eada" strokeWidth="1.4" opacity="0.4" strokeLinecap="round" />
      {/* band collar catching the light */}
      <path d="M118,190 C136,200 164,200 182,190 L184,206 C164,216 136,216 116,206Z" fill="url(#h-paper)" opacity="0.5" />
      <path d="M120,194 C60,208 16,236 4,340 L40,340 C50,262 84,222 132,208Z" fill="url(#h-paper)" opacity="0.5" />
      <path d="M150,64 C120,66 100,88 96,112 C110,86 130,76 158,76Z" fill="url(#h-paper)" opacity="0.55" />
    </svg>
  );
}

/** Classical column with fluting — the relic pedestals. */
export function Column({ className, style, h = 420 }: { className?: string; style?: CSSProperties; h?: number }) {
  const flutes = Array.from({ length: 9 }, (_, i) => 34 + i * 16.5);
  return (
    <svg viewBox={`0 0 240 ${h}`} className={className} style={style} aria-hidden preserveAspectRatio="xMidYMax meet">
      <rect x="10" y="0" width="220" height="26" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="10" y="0" width="220" height="26" fill="url(#h-light)" />
      <path d="M22,26 L218,26 L204,48 L36,48Z" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="30" y="48" width="180" height={h - 80} fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
      {flutes.map((x) => (
        <line key={x} x1={x} y1="52" x2={x} y2={h - 36} stroke="var(--ink)" strokeWidth="1.2" />
      ))}
      <rect x="150" y="48" width="60" height={h - 80} fill="url(#h-mid)" />
      <rect x="0" y={h - 32} width="240" height="32" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="0" y={h - 32} width="240" height="32" fill="url(#h-light)" />
    </svg>
  );
}

/** Comic backdrop, printed flat: spot colours, speed lines, stepped halftone, misprinted halo, glitch bands. */
export type Tone = 'dawn' | 'lemon' | 'sky' | 'lilac' | 'sunset' | 'night' | 'violet';
export function Backdrop({ tone }: { tone: Tone }) {
  return (
    <div className={`sv-bg sv-${tone}`} aria-hidden>
      <i className="sv-lines" /><i className="sv-dots sv-d1" /><i className="sv-dots sv-d2" /><i className="sv-dots sv-d3" /><i className="sv-ring" /><i className="sv-glitch" />
    </div>
  );
}

/** Sree as an anime-style ink character (original drawing, not traced from a photo). */
const SKIN = '#86553a';
const SKIN_SH = '#633c27';
const BEARD = '#2a1a12';
const SHIRT = '#5d7891';
const SHIRT_SH = '#465f77';
const INK = '#12100e';
const PAPER = '#f1eada';
const GOLD = '#d9a441';
const CYAN = '#19c6ff';
const MAGENTA = '#e8322b';

export function Portrait({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 360" className={className} preserveAspectRatio="xMidYMax slice" role="img" aria-label="Illustrated portrait of Sree">
      <defs>
        <clipPath id="eye-l"><path d="M117,147 C122,140 136,139 143,146 C138,153 123,154 117,147Z" /></clipPath>
        <clipPath id="eye-r"><path d="M183,147 C178,140 164,139 157,146 C162,153 177,154 183,147Z" /></clipPath>
        <pattern id="dots-ink" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="3.5" cy="3.5" r="1.7" fill={INK} /></pattern>
        <pattern id="dots-mag" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="2.25" cy="2.25" r="1.05" fill={MAGENTA} /></pattern>
        <pattern id="dots-cyan" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(15)"><circle cx="2.25" cy="2.25" r="1.1" fill={CYAN} /></pattern>
        <filter id="solid-cyan"><feFlood floodColor={CYAN} /><feComposite in2="SourceAlpha" operator="in" /></filter>
        <filter id="solid-mag"><feFlood floodColor={MAGENTA} /><feComposite in2="SourceAlpha" operator="in" /></filter>

        <g id="sree-char">
      {/* shirt body */}
      <path d="M26,360 C30,302 62,274 108,260 L132,254 L168,254 L192,260 C238,274 270,302 274,360Z" fill={SHIRT} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M212,270 C242,286 266,314 270,360 L226,360 C224,322 216,294 202,276Z" fill={SHIRT_SH} />
      <path d="M212,270 C242,286 266,314 270,360 L226,360 C224,322 216,294 202,276Z" fill="url(#dots-cyan)" opacity="0.7" />
      <path d="M86,268 C66,284 50,310 46,360 L56,360 C60,322 72,294 94,276Z" fill={PAPER} opacity="0.14" />
      <path d="M78,300 C74,320 72,340 72,360 M222,300 C226,320 228,340 228,360" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="4 5" opacity="0.5" />

      {/* neck + open V of the shirt */}
      <path d="M128,204 L128,256 L150,304 L172,256 L172,204Z" fill={SKIN} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M128,214 C138,236 162,236 172,214 L172,240 C162,250 138,250 128,240Z" fill={SKIN_SH} />
      <path d="M128,214 C138,236 162,236 172,214 L172,240 C162,250 138,250 128,240Z" fill="url(#h-dense)" opacity="0.4" />
      {/* thin gold chain */}
      <path d="M133,244 C138,266 145,286 150,296 C155,286 162,266 167,244" fill="none" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" />

      {/* band (mandarin) collar, open at the front */}
      <path d="M110,262 C114,248 124,242 132,244 L150,304 C134,292 120,278 110,262Z" fill={SHIRT} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M190,262 C186,248 176,242 168,244 L150,304 C166,292 180,278 190,262Z" fill={SHIRT_SH} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      {/* placket + buttons */}
      <path d="M150,304 L150,360" stroke={INK} strokeWidth="2" />
      <path d="M156,304 L156,360" stroke={INK} strokeWidth="1" opacity="0.4" />
      {[318, 344].map((y) => (
        <g key={y}><circle cx="153" cy={y} r="4.2" fill="#2b3440" stroke={INK} strokeWidth="1" /><circle cx="152" cy={y - 1.3} r="1.2" fill={PAPER} opacity="0.7" /></g>
      ))}
      <path d="M196,322 L208,322" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M197,321.4 L207,321.4" stroke={PAPER} strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />

      {/* head, slightly tilted */}
      <g transform="rotate(-3 150 230)">
        {/* ears */}
        <path d="M106,134 C94,130 89,148 93,158 C96,168 103,171 109,166" fill={SKIN} stroke={INK} strokeWidth="2.5" />
        <path d="M194,134 C206,130 211,148 207,158 C204,168 197,171 191,166" fill={SKIN} stroke={INK} strokeWidth="2.5" />
        <path d="M99,146 C97,152 99,158 103,160 M201,146 C203,152 201,158 197,160" fill="none" stroke={INK} strokeWidth="1.5" opacity="0.6" />

        {/* face — fuller jaw */}
        <path d="M104,116 C102,150 106,184 120,208 C130,224 142,234 150,235 C158,234 170,224 180,208 C194,184 198,150 196,116 C192,82 172,68 150,68 C128,68 108,82 104,116Z" fill={SKIN} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M182,120 C194,150 190,190 172,214 C180,188 184,158 176,124Z" fill={SKIN_SH} />
        {/* comic shading: halftone + cross-hatch in the shadow */}
        <path d="M182,120 C194,150 190,190 172,214 C180,188 184,158 176,124Z" fill="url(#dots-mag)" opacity="0.55" />
        <path d="M184,126 C192,152 189,184 176,206 C181,184 184,160 179,130Z" fill="url(#h-dense)" opacity="0.45" />
        <path d="M110,150 C112,170 116,182 122,192 C117,176 114,164 113,150Z" fill="url(#h-mid)" opacity="0.35" />
        {/* cheek halftone blush */}
        <circle cx="122" cy="170" r="9" fill="url(#dots-mag)" opacity="0.45" />
        <circle cx="178" cy="170" r="9" fill="url(#dots-mag)" opacity="0.45" />

        {/* short boxed beard along the jaw + chin, with stubble texture */}
        <path d="M108,164 C110,190 122,214 138,228 C144,233 148,235 150,235 C152,235 156,233 162,228 C178,214 190,190 192,164 C186,184 178,200 166,210 C160,206 156,205 150,205 C144,205 140,206 134,210 C122,200 114,184 108,164Z" fill={BEARD} opacity="0.62" />
        <path d="M108,164 C110,190 122,214 138,228 C144,233 148,235 150,235 C152,235 156,233 162,228 C178,214 190,190 192,164 C186,184 178,200 166,210 C160,206 156,205 150,205 C144,205 140,206 134,210 C122,200 114,184 108,164Z" fill="url(#h-mid)" opacity="0.18" />

        {/* brows — thick, fairly straight */}
        <path d="M114,131 C122,126 135,125 143,128" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
        <path d="M157,128 C165,125 178,126 186,131" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />

        {/* almond eyes, smiling squint */}
        {[{ id: 'eye-l', cx: 130, shape: 'M117,147 C122,140 136,139 143,146 C138,153 123,154 117,147Z', lid: 'M115,147 C121,138 137,137 144,145', low: 'M121,156 C127,159 134,159 139,156' },
          { id: 'eye-r', cx: 170, shape: 'M183,147 C178,140 164,139 157,146 C162,153 177,154 183,147Z', lid: 'M185,147 C179,138 163,137 156,145', low: 'M179,156 C173,159 166,159 161,156' }].map((e) => (
          <g key={e.id}>
            <path d={e.shape} fill={PAPER} />
            <g clipPath={`url(#${e.id})`}>
              <circle cx={e.cx} cy="147" r="6.8" fill="#2e1b11" />
              <circle cx={e.cx} cy="147" r="3.4" fill={INK} />
              <circle cx={e.cx + 2.6} cy="144" r="2.3" fill={PAPER} />
              <circle cx={e.cx - 2.6} cy="150.4" r="0.9" fill={PAPER} opacity="0.8" />
            </g>
            <path d={e.lid} fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
            <path d={e.low} fill="none" stroke={INK} strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
          </g>
        ))}

        {/* broad, rounded nose */}
        <path d="M151,150 C151,162 148,169 141,173 C138,177 141,182 147,181 C149,184 153,184 155,181 C161,182 164,177 160,173 C155,169 153,162 153,154" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M155,160 C158,168 163,173 160,178 C157,181 156,181 155,181Z" fill={SKIN_SH} opacity="0.85" />
        <ellipse cx="145.5" cy="178.5" rx="2.2" ry="1.3" fill={INK} opacity="0.7" />
        <ellipse cx="156.5" cy="178.5" rx="2.2" ry="1.3" fill={INK} opacity="0.7" />

        {/* thin moustache */}
        <path d="M132,191 C139,185 146,185 150,188 C154,185 162,185 169,190 C161,190 155,191 150,192 C145,191 139,191 132,191Z" fill={BEARD} opacity="0.8" />

        {/* lopsided closed smile — lifts on one side */}
        <path d="M134,195 C142,204 158,204 170,191" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M139,200 C147,209 160,207 166,197 C158,204 147,205 139,200Z" fill="#6e3a2b" />
        <path d="M126,186 C124,193 127,199 131,202 M174,184 C177,190 176,196 172,199" fill="none" stroke={SKIN_SH} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M169,192 L173,188" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <path d="M132,193 L135,196" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />

        {/* faded short sides */}
        <path d="M103,128 C100,140 101,150 104,158 L109,152 C107,144 107,135 108,126Z" fill="#3a3632" />
        <path d="M197,130 C200,142 199,150 196,158 L191,152 C193,144 193,136 192,128Z" fill="#3a3632" />
        {/* thick hair swept up and across */}
        <path d="M103,132 C95,108 97,82 110,66 C123,48 146,36 170,38 C193,40 211,55 212,76 C213,90 207,99 200,103 C202,114 200,124 197,134 C195,120 191,110 185,104 C191,100 193,93 189,89 C177,85 162,87 150,93 C138,99 124,103 111,105 C107,113 105,122 103,132Z" fill={INK} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        {/* fringe lock dipping onto the forehead */}
        <path d="M111,105 C117,112 126,114 133,111 C127,107 123,103 122,99Z" fill={INK} />
        {/* strand direction + shine */}
        <path d="M113,98 C126,78 150,62 184,60 M122,88 C140,68 166,56 198,64 M138,94 C156,80 178,76 202,84 M156,90 C170,84 184,84 196,90" fill="none" stroke={PAPER} strokeWidth="2" strokeLinecap="round" opacity="0.45" />
        <path d="M132,52 C148,44 170,43 188,50" fill="none" stroke="#2a2621" strokeWidth="2.2" strokeLinecap="round" />
      </g>
        </g>
      </defs>

      {/* comic background: flat spot colours, halftone, speed burst */}
      <rect x="-60" y="-60" width="420" height="480" fill="#e8322b" />
      <path d="M-60,250 L360,190 L360,420 L-60,420Z" fill="#b8231d" />
      <rect x="-60" y="-60" width="420" height="480" fill="url(#dots-ink)" opacity="0.18" />
      {Array.from({ length: 40 }, (_, i) => (
        <line key={i} x1="150" y1={i % 2 ? 10 : 24} x2="150" y2="-140" stroke={INK} strokeWidth={i % 3 ? 2 : 5} opacity="0.32" transform={`rotate(${i * 9} 150 140)`} />
      ))}
      <circle cx="146" cy="136" r="100" fill="none" stroke={CYAN} strokeWidth="10" opacity="0.9" />
      <circle cx="150" cy="140" r="100" fill="#ffd23f" stroke={INK} strokeWidth="3" />
      <circle cx="150" cy="140" r="100" fill="url(#dots-mag)" opacity="0.35" />

      {/* print misregistration: cyan + magenta plates offset under the key plate */}
      <use href="#sree-char" filter="url(#solid-cyan)" className="sv-c" />
      <use href="#sree-char" filter="url(#solid-mag)" className="sv-m" />
      <use href="#sree-char" />

      {/* glitch slices that flicker on a beat */}
      <rect className="sv-slice" x="0" y="118" width="300" height="7" fill={CYAN} style={{ mixBlendMode: 'multiply' }} />
      <rect className="sv-slice sv-slice-2" x="0" y="214" width="300" height="4" fill={MAGENTA} style={{ mixBlendMode: 'multiply' }} />
    </svg>
  );
}

/** Hand-drawn spot illustrations for the hobby cards (cream line, hatch shading, flat spot colours). */
export type HobbyKind = 'ride' | 'content' | 'explore';
export function HobbyArt({ kind, className }: { kind: HobbyKind; className?: string }) {
  const L = { stroke: 'var(--ink)', strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 240 140" className={className} aria-hidden>
      {kind === 'ride' && (
        <g>
          {[64, 78, 92].map((y, i) => <line key={y} x1={8 + i * 6} y1={y} x2={34 + i * 4} y2={y} {...L} strokeWidth={2} opacity={0.6} />)}
          <line x1="0" y1="122" x2="240" y2="122" {...L} />
          <rect x="0" y="123" width="240" height="17" fill="url(#h-light)" opacity="0.5" />
          {[62, 180].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="98" r="23" fill="#141210" {...L} strokeWidth={6} />
              <circle cx={cx} cy="98" r="13" fill="none" {...L} strokeWidth={1.4} />
              {[0, 45, 90, 135].map((a) => <line key={a} x1={cx - 13} y1="98" x2={cx + 13} y2="98" {...L} strokeWidth={1} transform={`rotate(${a} ${cx} 98)`} />)}
              <circle cx={cx} cy="98" r="3.5" fill="var(--ink)" />
            </g>
          ))}
          <path d="M62,98 L104,92 L120,104 L96,104Z" fill="none" {...L} />
          <path d="M98,76 L138,76 L140,104 L100,104Z" fill="url(#h-mid)" {...L} />
          <path d="M96,104 L52,100" {...L} strokeWidth={5} stroke="#19c6ff" />
          <path d="M44,74 L84,66 L114,66 L112,74 L84,76Z" fill="var(--ink)" {...L} />
          <path d="M110,66 Q122,48 152,54 L156,70 L114,74Z" fill="#e8322b" {...L} />
          <path d="M152,54 L180,98" {...L} strokeWidth={4.5} />
          <path d="M146,46 L160,40 M160,40 L166,42" {...L} strokeWidth={3.5} />
          <circle cx="164" cy="62" r="7" fill="#ffd23f" {...L} />
          <path d="M158,82 Q176,70 196,84" fill="none" {...L} />
        </g>
      )}
      {kind === 'content' && (
        <g>
          <rect x="34" y="30" width="66" height="96" rx="6" fill="url(#h-light)" {...L} transform="rotate(-10 67 78)" />
          <rect x="52" y="22" width="66" height="96" rx="6" fill="#141210" {...L} transform="rotate(-4 85 70)" />
          <rect x="92" y="14" width="66" height="112" rx="9" fill="#141210" {...L} />
          <rect x="99" y="24" width="52" height="80" fill="#e8322b" {...L} strokeWidth={1.6} />
          <circle cx="125" cy="62" r="16" fill="#ffd23f" {...L} />
          <path d="M120,54 L133,62 L120,70Z" fill="#12100e" />
          <circle cx="106" cy="31" r="3" fill="#ffd23f" />
          <line x1="116" y1="115" x2="134" y2="115" {...L} />
          <circle cx="196" cy="52" r="26" fill="none" {...L} strokeWidth={6} stroke="#ffd23f" />
          <circle cx="196" cy="52" r="26" fill="none" {...L} strokeWidth={1.4} />
          <path d="M196,78 L196,104 M196,104 L178,128 M196,104 L214,128 M196,104 L196,128" {...L} />
          <path d="M10,112 L24,96 L36,104 L54,82" fill="none" {...L} stroke="#19c6ff" strokeWidth={3} />
          <path d="M46,82 L54,82 L54,90" fill="none" {...L} stroke="#19c6ff" strokeWidth={3} />
        </g>
      )}
      {kind === 'explore' && (
        <g>
          <circle cx="58" cy="34" r="14" fill="#ffd23f" {...L} />
          <path d="M0,118 L56,52 L92,92 L138,34 L196,100 L240,72 L240,140 L0,140Z" fill="url(#h-mid)" {...L} />
          <path d="M56,52 L66,64 L58,62 L50,68Z M138,34 L150,48 L140,46 L130,52Z" fill="var(--ink)" />
          <path d="M96,140 C110,118 150,116 140,100 C132,88 112,94 118,82" fill="#141210" {...L} strokeWidth={14} stroke="var(--ink)" />
          <path d="M96,140 C110,118 150,116 140,100 C132,88 112,94 118,82" fill="none" stroke="#141210" strokeWidth={9} strokeLinecap="round" />
          <path d="M96,140 C110,118 150,116 140,100 C132,88 112,94 118,82" fill="none" stroke="#ffd23f" strokeWidth={1.6} strokeDasharray="5 6" />
          <path d="M186,58 C172,58 166,46 166,38 A20,20 0 0 1 206,38 C206,46 200,58 186,58Z" transform="translate(0 4)" fill="#e8322b" {...L} />
          <circle cx="186" cy="40" r="6" fill="#141210" {...L} strokeWidth={1.6} />
          <ellipse cx="186" cy="66" rx="10" ry="3" fill="none" {...L} strokeWidth={1.4} />
        </g>
      )}
    </svg>
  );
}

/* Brand marks (lucide v1 dropped brand icons). */
export function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}
export function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
