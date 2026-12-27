/* How the land is drawn: rock that breaks, scrub, and a road up it. Everything comes from one seeded hand, worked out once,
   so a whole hillside is a handful of paths. */
export type P = [number, number];
export const hand = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
export const n1 = (v: number) => Math.round(v * 10) / 10;
export const poly = (pts: P[]) => `M${pts.map(([x, y]) => `${n1(x)},${n1(y)}`).join('L')}Z`;

/** A skyline broken up the way rock breaks: halve every edge and nudge the middle, a few times over. */
export function ridge(pts: P[], rough: number, seed: number): P[] {
  const r = hand(seed);
  for (let pass = 0; pass < 4; pass++, rough *= 0.52) pts = pts.flatMap((p, i) => { const q = pts[i + 1]; return q ? [p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + (r() - 0.5) * rough] as P] : [p]; });
  return pts;
}
export const heightAt = (line: P[], x: number) => { const i = Math.max(1, line.findIndex((p) => p[0] >= x)), [a, b] = [line[i - 1], line[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0] || 1); };
export const under = (line: P[], floor = 760) => `${poly(line).slice(0, -1)}L${line[line.length - 1][0]},${floor}L${line[0][0]},${floor}Z`;
export const along = (line: P[]) => `M${line.map(([x, y]) => `${n1(x)},${n1(y)}`).join('L')}`;

/** A cliff band under a rim: square-cut blocks in two courses with a ledge between. Faces turned to the moon go in `lit`. */
export function cliff(line: P[], from: number, to: number, tall: number, seed: number) {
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
export function scrub(line: P[], from: number, to: number, start: number, depth: number, count: number, seed: number) {
  const r = hand(seed); let d = '';
  for (let i = 0; i < count; i++) { const x = from + r() * (to - from), k = Math.sqrt(r()), y = heightAt(line, x) + start + k * depth, s = 2.5 + k * 7; d += `M${n1(x - s)},${n1(y)}q${n1(s * 0.2)},${n1(-s * 1.1)} ${n1(s)},${n1(-s)}q${n1(s * 0.9)},${n1(-s * 0.1)} ${n1(s)},${n1(s)}`; }
  return d;
}

/** A ghat road from its centre line and widths, near to far: tar, the wall under its outer edge, and painted kerb stones. */
export function ghat(climb: [number, number, number][]) {
  const pts: { c: P; w: number; up: P; low: P }[] = [];
  const cr = (a: number, b: number, c: number, d: number, t: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  const at = (i: number) => climb[Math.min(climb.length - 1, Math.max(0, i))];
  for (let i = 0; i < climb.length - 1; i++) for (let k = 0; k < 14; k++) { const v = [0, 1, 2].map((j) => cr(at(i - 1)[j], at(i)[j], at(i + 1)[j], at(i + 2)[j], k / 14)); pts.push({ c: [v[0], v[1]], w: v[2], up: [0, 0], low: [0, 0] }); }
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)].c, b = pts[Math.min(pts.length - 1, i + 1)].c, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    let nx = -dy / L, ny = dx / L; if (ny < 0 || (Math.abs(ny) < 0.02 && nx < 0)) { nx = -nx; ny = -ny; }
    const h = p.w / 2; p.low = [p.c[0] + nx * h * 1.15, p.c[1] + ny * h * 0.62]; p.up = [p.c[0] - nx * h * 1.15, p.c[1] - ny * h * 0.62];
  });
  type Q = (typeof pts)[0];
  const quads = (pick: (i: number) => boolean, make: (a: Q, b: Q) => P[]) => pts.slice(0, -1).map((p, i) => (pick(i) ? poly(make(p, pts[i + 1])) : '')).join('');
  const drop = (p: P, d: number): P => [p[0], p[1] + d];
  return {
    pts,
    tar: quads(() => true, (a, b) => [a.up, [b.up[0] + (b.up[0] - a.up[0]) * 0.1, b.up[1]], [b.low[0] + (b.low[0] - a.low[0]) * 0.1, b.low[1]], a.low]),
    wall: quads(() => true, (a, b) => [a.low, b.low, drop(b.low, b.w * 0.42), drop(a.low, a.w * 0.42)]),
    kerb: quads((i) => i % 2 === 0, (a, b) => [drop(a.low, -a.w * 0.2), drop(b.low, -b.w * 0.2), drop(b.low, b.w * 0.08), drop(a.low, a.w * 0.08)]),
  };
}
