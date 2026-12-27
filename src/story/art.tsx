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

/** The opening's printed sky: speed lines, stepped dots, a halo and a flicker. Only the opening has this. */
export function PrintBackdrop() {
  return (
    <div className="sv-print" aria-hidden>
      <i className="sv-lines" /><i className="sv-dots sv-d1" /><i className="sv-dots sv-d2" /><i className="sv-dots sv-d3" /><i className="sv-ring" /><i className="sv-glitch" />
    </div>
  );
}

/** A chapter's flat colour. */
export type Tone = 'work' | 'hill' | 'bench' | 'night' | 'red' | 'dark';
export function Backdrop({ tone }: { tone: Tone }) {
  return <div className={`sv-bg sv-${tone}`} aria-hidden />;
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
