import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import me from '@/assets/images/me.webp';
import { Backdrop } from '../art';
import { JOURNEY, type JourneyItem } from '../content';
import { useContent } from '../store';
import { ChapterMark } from '../ui';

/* ───────── Km 3 — How I got here: directions chalked on a classroom board ─────────
   The board holds the screen while you scroll. A stick of chalk draws the road, stops, and sketches each milestone. */
const PEN = '#e8ebe2', RED = '#f2877b', YELLOW = '#f4d873'; // white chalk, the pink one for corrections, yellow for years

/* The sketches. Lines are left open, doubled and overshot on purpose, the way a hand does it.
   Everything carries pathLength={1}, so each stroke can be drawn by its own length. */
const I = ({ d, red, w = 2.1, o }: { d: string; red?: boolean; w?: number; o?: number }) => <path d={d} pathLength={1} stroke={red ? RED : PEN} strokeWidth={w} opacity={o} />;
const T = ({ x, y, s = 15, red, r = 0, children }: { x: number; y: number; s?: number; red?: boolean; r?: number; children: string }) => <text x={x} y={y} fontSize={s} fill={red ? RED : PEN} transform={r ? `rotate(${r} ${x} ${y})` : undefined}>{children}</text>;

const SKETCH: Record<NonNullable<JourneyItem['art']>, ReactNode> = {
  // first year: a page of notes that finally makes sense
  study: <>
    <I d="M26,22 C60,14 112,18 128,30 C146,16 206,12 240,22 L243,158 C206,150 150,152 130,166 C110,152 62,150 24,160 Z" /><I d="M128,31 C131,70 127,120 130,165" /><I d="M29,25 L27,157 M238,25 L241,156" w={1.1} o={0.5} />
    <T x={35} y={52} s={10.5}>for i in range(10):</T><T x={46} y={70} s={10.5}>print(i)</T><I d="M40,86 C60,84 84,88 104,85" w={1.4} /><I d="M42,91 C62,88 80,92 101,89" w={1.4} />
    <T x={34} y={114} s={11.5} red r={-4}>why stop at 9??</T><I d="M148,46 C176,42 200,45 224,43 M148,62 C172,59 196,62 216,60 M149,78 C168,76 184,79 206,76" w={1.2} o={0.6} />
    <T x={141} y={112} s={12.5} red r={-5}>ohh. starts at 0</T><I d="M146,121 C172,115 206,113 232,110" red w={1.8} /><I d="M150,125 C176,119 204,118 228,114" red w={1.4} />
    <I d="M196,136 a8,8 0 1 1 1,0 M193,127 v1 M199,127 v1 M191,131 q5,4 9,-1" w={1.6} />
  </>,
  // the college event: one mic, everybody's heads
  stage: <>
    <I d="M60,20 C110,14 160,16 214,20" /><I d="M62,20 L74,14 M210,20 L200,13" w={1.4} /><I d="M78,20 C80,40 72,52 60,62 M196,19 C194,38 204,54 216,62" w={1.4} o={0.7} />
    <I d="M40,112 C90,106 180,107 234,111" /><I d="M43,117 C96,111 176,112 231,116" w={1.3} /><I d="M138,109 L136,62 M126,110 L150,108" /><I d="M130,52 q7,-9 13,-1 q4,9 -5,12 q-10,0 -8,-11 M131,56 L143,52 M133,60 L142,57" w={1.7} />
    <T x={156} y={52} s={16} r={-6}>hello hello</T><T x={160} y={71} s={16} r={-6}>mic check?</T><I d="M150,56 q5,2 6,-4" w={1.4} />
    {[[30, 146], [58, 142], [84, 148], [112, 143], [140, 149], [168, 143], [196, 147], [222, 142]].map(([x, y], i) => <I key={x} d={`M${x - 9},${y} a9,9.5 0 1 1 1,3 M${x - 14},${y + 26} q3,-15 ${14 + (i % 3)},-15 q12,1 14,15 ${i % 3 === 1 ? `M${x + 10},${y + 14} L${x + 17},${y - 14}` : ''} ${i % 4 === 2 ? `M${x - 11},${y + 15} L${x - 16},${y - 12}` : ''}`} w={1.8} />)}
  </>,
  // design lead: two that didn't make it, one that did
  poster: <>
    <I d="M20,30 L78,26 L81,118 L22,121 Z" /><I d="M34,44 L66,42 M34,54 L58,52" w={1.6} /><I d="M50,86 a15,15 0 1 1 1,0" w={1.6} /><I d="M12,20 L90,130" red w={2.6} /><I d="M88,18 L14,128" red w={2.6} /><T x={34} y={146} red s={15}>no</T>
    <I d="M100,28 L156,30 L154,120 L98,117 Z" /><I d="M108,40 L146,42 L145,78 L107,76 Z M108,41 L145,77 M146,43 L108,75" w={1.4} /><I d="M110,92 L142,93 M110,101 L132,102" w={1.6} /><I d="M92,20 L162,126 M160,20 L94,128" red w={2.4} /><T x={108} y={146} red s={15}>also no</T>
    <I d="M178,26 L240,24 L242,122 L180,124 Z" w={2.4} /><I d="M210,72 m-20,0 a20,20 0 1 1 1,3" /><I d="M194,60 L224,86 M191,70 L216,90 M200,54 L229,78" w={1.2} /><I d="M190,102 L230,101" w={3} /><I d="M192,111 L216,110" w={1.6} />
    <I d="M170,72 C164,20 196,6 218,8 C258,12 262,66 254,106 C246,140 196,146 178,128 C168,116 170,92 174,60" red w={2.2} /><T x={178} y={160} red s={18} r={-3}>this one!</T>
  </>,
  // the hackathon: what time it was, and what it cost in chai
  night: <>
    <I d="M66,24 a40,40 0 1 0 3,0 M64,28 a36,37 0 1 1 -4,1" /><I d="M67,30 v7 M67,92 v7 M31,64 h7 M96,64 h7" w={1.8} /><I d="M67,64 L66,40" w={3} /><I d="M67,64 L86,65" w={3} /><T x={26} y={126} s={15}>3 am, again</T>
    <I d="M128,38 L212,34 L216,88 L131,91 Z M118,104 L228,99 L216,89 M118,104 L131,91" /><T x={142} y={60} s={13}>error</T><I d="M140,56 L176,53" red w={2} /><T x={142} y={80} s={15}>it runs :)</T>
    <T x={122} y={156} s={16}>chai</T><I d="M160,142 l-2,18 M167,141 l-1,19 M174,142 l-2,18 M181,141 l0,19 M154,158 L188,143 M200,142 l-2,18 M207,141 l-1,19" red w={2.2} />
    <I d="M222,138 h22 l-3,24 h-16 Z M225,144 h17" w={1.8} /><I d="M229,132 q-4,-6 1,-11 M237,132 q-4,-6 1,-11" w={1.4} />
  </>,
  // the internship: the list, all ticked
  ship: <>
    <I d="M34,16 L196,10 L202,158 L40,163 Z" /><I d="M38,20 L42,160" w={1.1} o={0.5} />
    {['Screens', 'State', 'Data', 'Shipped'].map((t, i) => <g key={t}><I d={`M56,${36 + i * 32} l16,-1 l1,16 l-16,1 Z`} w={1.8} /><T x={86} y={51 + i * 32} s={20}>{t}</T><I d={`M58,${42 + i * 32} l8,9 q9,-18 20,-26`} red w={3} /></g>)}
    <I d="M84,155 C112,150 140,153 166,149 M88,159 C116,154 138,157 160,153" red w={1.8} /><T x={208} y={140} s={19} red r={-12}>done.</T>
  </>,
};

function Sketch({ art }: { art: NonNullable<JourneyItem['art']> }) {
  return <svg viewBox="8 0 260 180" className="sketch w-full overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{SKETCH[art]}</svg>;
}

/** Ring a word the way you do with a pen: one lap and a bit, never closed neatly. */
function Ring() {
  return <svg viewBox="0 0 120 60" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-4 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+32px)] overflow-visible" fill="none" stroke={RED} strokeWidth="2.4" strokeLinecap="round" aria-hidden><path className="ring" pathLength={1} d="M22,10 C52,-2 104,0 114,24 C122,48 74,60 40,56 C8,52 -4,34 8,18 C20,4 58,0 86,6" /></svg>;
}

type Pt = { x: number; y: number };
/** The road through every stop. Each stop sits on the outside of a bend, so the road never runs over the writing.
    It only ever heads down the page, which lets it be uncovered from the top like a blind. */
function roadThrough(p: Pt[], wide: boolean) {
  return p.slice(1).reduce((d, b, i) => {
    const a = p[i], dy = b.y - a.y, lean = wide ? 0 : i % 2 ? 3 : 24; // on phones the stops are in one line, so let it wander a little
    return `${d} C${a.x + lean},${a.y + dy * 0.52} ${b.x + lean},${b.y - dy * 0.52} ${b.x},${b.y}`;
  }, `M${p[0].x},${p[0].y}`);
}

/** A stick of chalk, worn on one side, its tip at 0,0. */
function Chalk() {
  return <g className="chalk"><g transform="rotate(38)"><path d="M-1,0 L-8,-9 L-8,-56 Q0,-61 8,-56 L8,-11 Z" fill="#f3f1e8" stroke="#0c1310" strokeWidth="1.5" /><path d="M-8,-9 L8,-11 M3,-56 V-14" stroke="#c9c8bd" strokeWidth="2" fill="none" /></g></g>;
}

export function Journey() {
  const stops = useContent((s) => s.journey);
  const stage = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [road, setRoad] = useState({ d: '', w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = sheet.current!;
    const measure = () => {
      // offsets, not client rects: the camera may be part-way down the board when this runs
      const at = (n: HTMLElement): Pt => { let x = n.offsetWidth / 2, y = n.offsetHeight / 2; for (let e: HTMLElement | null = n; e && e !== el; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; } return { x, y }; };
      const pts = [...el.querySelectorAll<HTMLElement>('[data-stop]')].map(at);
      if (pts.length > 1) { const next = { d: roadThrough(pts, el.offsetWidth > 700), w: el.offsetWidth, h: el.offsetHeight }; setRoad((r) => (r.d === next.d && r.h === next.h ? r : next)); }
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts.ready.then(measure);
    return () => ro.disconnect();
  }, [stops]);

  useGSAP(() => {
    if (!road.d) return;
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const root = stage.current!, el = sheet.current!, q = gsap.utils.selector(root);
      const cam = root.querySelector<HTMLElement>('.cam')!, line = root.querySelector<SVGPathElement>('.road-line')!, blind = root.querySelector<SVGSVGElement>('.road')!, chalk = root.querySelector<SVGGElement>('.chalk')!;
      // the road only ever heads down the board, so "how far" is a height, and a table gives the x for it
      const len = line.getTotalLength(), table = Array.from({ length: 401 }, (_, i) => line.getPointAtLength((len * i) / 400));
      const xAt = (y: number) => { let lo = 0, hi = 400; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (table[m].y < y) lo = m; else hi = m; } return table[hi].x; };
      const marks = [...el.querySelectorAll<HTMLElement>('[data-stop]')].map((n) => { let y = n.offsetHeight / 2; for (let e: HTMLElement | null = n; e && e !== el; e = e.offsetParent as HTMLElement | null) y += e.offsetTop; return y; });
      const tip = { y: marks[0] };
      const follow = () => { blind.style.clipPath = `inset(0 -40px ${road.h - tip.y}px -40px)`; chalk.setAttribute('transform', `translate(${xAt(tip.y)} ${tip.y}) rotate(${Math.sin(tip.y * 0.09) * 7})`); };
      const camY = (y: number) => -gsap.utils.clamp(0, Math.max(0, cam.offsetHeight - root.offsetHeight), y + el.offsetTop - root.offsetHeight * 0.55);
      const write = { clipPath: 'inset(-12% 100% -20% -4%)' }, written = { clipPath: 'inset(-12% -6% -20% -4%)' };

      gsap.set(q('.sketch path, .ring, .mark path'), { strokeDasharray: '1 1.02', strokeDashoffset: 1.01 });
      gsap.set(q('.sketch text'), { opacity: 0 });
      gsap.set(q('.write'), write);
      gsap.set(q('.here-ink'), write);
      gsap.set(q('.here-photo'), { opacity: 0, y: -90, rotate: 16 });
      follow();

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root, start: 'top top', end: () => `+=${root.offsetHeight * (stops.length * 0.85 + 0.9)}`, pin: true, scrub: 0.7, invalidateOnRefresh: true },
      });
      q('.stop').forEach((stop, i) => {
        const s = gsap.utils.selector(stop), y = marks[i + 1];
        tl.to(tip, { y, duration: 1, ease: 'power1.inOut', onUpdate: follow })
          .to(cam, { y: () => camY(y), duration: 1, ease: 'power1.inOut' }, '<')
          .to(s('.mark path'), { strokeDashoffset: 0, duration: 0.22, stagger: 0.12 }, '-=0.12')
          .to(s('.write'), { ...written, duration: 0.42, stagger: 0.2 }, '<0.05')
          .to(s('.ring'), { strokeDashoffset: 0, duration: 0.3 }, '<0.3')
          .to(s('.sketch path'), { strokeDashoffset: 0, duration: 0.34, stagger: { amount: 0.75 } }, '<-0.25')
          .to(s('.sketch text'), { opacity: 1, duration: 0.16, stagger: { amount: 0.6 } }, '<0.25')
          .to({}, { duration: 0.22 });
      });
      tl.to(tip, { y: marks[marks.length - 1], duration: 0.8, ease: 'power1.inOut', onUpdate: follow })
        .to(cam, { y: () => camY(1e6), duration: 1, ease: 'power1.inOut' }, '<')
        .to(chalk, { opacity: 0, duration: 0.15 })
        .to(q('.here-ink'), { ...written, duration: 0.45 }, '<')
        .to(q('.here-photo'), { opacity: 1, y: 0, rotate: 3.5, duration: 0.5, ease: 'back.out(1.6)' }, '<0.15')
        .to({}, { duration: 0.35 });
      // this pin can arrive after triggers further down the page were measured
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
  }, { scope: stage, dependencies: [road, stops], revertOnUpdate: true });

  return (
    <section id="journey" ref={stage} className="isolate relative bg-[var(--paper)] motion-safe:h-[100svh] motion-safe:overflow-hidden">
      <Backdrop tone="hill" />
      <div className="cam mx-auto max-w-6xl px-3 pb-10 pt-24 will-change-transform md:px-8 md:pt-28">
        <div className="px-3 md:px-0"><ChapterMark km={3} name="STORY" /></div>

        <div ref={sheet} className="board relative mt-6 px-5 pb-28 pt-12 text-[#e8ebe2] md:px-20 md:pb-32 md:pt-16">
          {/* yesterday's lesson, not quite wiped off */}
          <svg viewBox="0 0 1000 2000" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" fill="none" stroke="#dfe6dc" strokeLinecap="round" aria-hidden><path d="M60,210 C300,150 620,260 930,180 M120,300 C360,250 600,340 860,280" strokeWidth="70" opacity="0.022" /><path d="M80,800 C340,900 520,700 900,820 M160,900 C420,960 640,840 940,930" strokeWidth="84" opacity="0.02" /><path d="M70,1420 C330,1340 660,1500 930,1400 M100,1530 C420,1600 700,1480 900,1560" strokeWidth="76" opacity="0.024" /></svg>

          <svg className="pointer-events-none absolute left-0 top-0" width={road.w} height={road.h} fill="none" aria-hidden><path d={road.d} stroke={PEN} strokeWidth="1.8" strokeDasharray="2 10" strokeLinecap="round" opacity="0.4" /></svg>
          <svg className="road pointer-events-none absolute left-0 top-0 will-change-[clip-path]" width={road.w} height={road.h} fill="none" strokeLinecap="round" aria-hidden>
            <path className="road-line" d={road.d} stroke={PEN} strokeWidth="21" /><path d={road.d} stroke="#121b17" strokeWidth="15.5" /><path d={road.d} stroke={YELLOW} strokeWidth="2.2" strokeDasharray="11 10" />
          </svg>

          <h2 className="f-serif relative text-[clamp(2.9rem,7.4vw,7rem)] leading-[0.9]">How I got here</h2>
          <p className="f-hand relative mt-3 text-[clamp(1.15rem,1.7vw,1.6rem)] opacity-90">directions, <s className="decoration-[#f2877b] decoration-2">roughly</s> not to scale</p>
          <span data-stop className="absolute left-[34px] top-[196px] h-1 w-1 md:left-[58%] md:top-[212px]" />

          <ol className="relative mt-24 space-y-16 md:mt-32 md:space-y-24">
            {stops.map((j, i) => <Stop key={i} j={j} i={i} art={j.art ?? JOURNEY[i]?.art} />)}
          </ol>

          <div className="relative mt-20 flex items-center gap-6 pl-14 md:mt-12 md:justify-center md:gap-10 md:pl-0">
            <span data-stop className="absolute left-[14px] top-1/2 h-1 w-1 md:left-1/2 md:top-[52px]" />
            <p className="here-ink f-hand text-[clamp(1.6rem,3vw,2.9rem)] font-bold leading-none md:pt-24" style={{ color: RED }}>you are<br />here
              <svg viewBox="0 0 120 40" className="mt-2 w-24 overflow-visible md:w-32" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" aria-hidden><path d="M4,22 C34,34 72,32 112,14 M98,8 L113,13 L105,28" /></svg>
            </p>
            <figure className="here-photo relative w-[136px] shrink-0 rotate-[3.5deg] bg-[#f1eada] p-2 pb-1 shadow-[0_10px_24px_rgba(0,0,0,0.5)] md:mt-24 md:w-[196px] md:p-2.5">
              <i className="tape -top-4 left-1/2 -ml-9 -rotate-[4deg]" aria-hidden />
              <img src={me} alt="Sree looking out over tea hills at sunset" width={480} height={600} className="w-full" /><figcaption className="f-hand pt-1.5 text-center text-lg text-[#1d2340]">me</figcaption>
            </figure>
          </div>

          <svg className="pointer-events-none absolute left-0 top-0 z-20 overflow-visible motion-reduce:hidden" width={road.w} height={road.h} aria-hidden><Chalk /></svg>
          {/* the ledge: a duster and what is left of the chalk */}
          <svg viewBox="0 0 400 46" preserveAspectRatio="xMinYMax meet" className="pointer-events-none absolute bottom-0 right-6 w-[min(62%,300px)]" aria-hidden><path d="M210,14 h112 v26 h-112Z" fill="#7a5a3a" stroke="#0c1310" strokeWidth="2.5" /><path d="M210,30 h112 v14 h-112Z" fill="#d9d4c4" stroke="#0c1310" strokeWidth="2.5" /><path d="M222,20 h84" stroke="#9a7650" strokeWidth="3" strokeLinecap="round" /><g strokeWidth="9" strokeLinecap="round"><path d="M44,40 h44" stroke="#f3f1e8" /><path d="M112,40 h22" stroke={YELLOW} /><path d="M160,40 h14" stroke={RED} /></g></svg>
        </div>
      </div>
    </section>
  );
}

function Stop({ j, i, art }: { j: JourneyItem; i: number; art?: JourneyItem['art'] }) {
  const flip = i % 2 === 1;
  return (
    <li className="stop relative grid gap-5 pl-14 md:grid-cols-[1fr_190px_1fr] md:items-center md:gap-0 md:pl-0">
      <div className={flip ? 'md:order-3 md:pl-6' : 'md:pr-6 md:text-right'}>
        <p className={`f-hand inline-flex items-baseline gap-4 font-bold leading-none ${flip ? '' : 'md:flex-row-reverse'}`}>
          <span className="relative inline-block text-[clamp(2.3rem,4.4vw,4.1rem)]" style={{ color: YELLOW }}><span className="write inline-block">{j.year}</span>{i === stopsRinged(i) && <Ring />}</span><span className="write inline-block text-[clamp(1rem,1.35vw,1.25rem)] font-normal">{j.org}</span>
        </p>
        <h3 className="write f-hand mt-3 text-[clamp(1.45rem,2.3vw,2.15rem)] font-bold leading-[1.1]">{j.title}</h3>
        <p className={`write f-hand mt-2 max-w-[24rem] text-[clamp(1.08rem,1.4vw,1.32rem)] leading-snug ${flip ? '' : 'md:ml-auto'}`}>{j.text}</p>
      </div>
      <span className={`absolute left-0 top-4 grid w-8 place-items-center md:static md:order-2 md:w-auto ${flip ? 'md:justify-self-end md:pr-2' : 'md:justify-self-start md:pl-2'}`}>
        <span data-stop className="grid h-8 w-8 place-items-center"><svg viewBox="0 0 40 40" className="mark relative z-10 h-9 w-9 overflow-visible" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" aria-hidden><circle cx="20" cy="20" r="15" fill="#121b17" stroke="none" /><path pathLength={1} d="M21,5 C31,5 36,12 35,21 C34,31 27,36 18,35 C9,34 4,28 5,19 C6,10 13,5 24,6" /><path pathLength={1} d="M14,14 L27,27" /><path pathLength={1} d="M27,13 L14,27" /></svg></span>
      </span>
      {art && <div className={`w-full max-w-[340px] ${flip ? 'md:order-1 md:ml-auto md:pr-2' : 'md:order-3 md:pl-2'}`} style={{ rotate: `${[-2, 1.5, -1, 2, -1.5][i % 5]}deg` }}><Sketch art={art} /></div>}
    </li>
  );
}
/** Only the first and last years get ringed; ringing them all would be a template. */
const stopsRinged = (i: number) => (i === 0 || i === 4 ? i : -1);
