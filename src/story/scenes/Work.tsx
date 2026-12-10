import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { animate, AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { Column, GithubIcon } from '../art';
import { ARCHIVE, CINEMA, RELICS, scroller, type Relic } from '../content';

/* ───────── Ch.2 — The Relics: horizontal gallery, projects are the only colour ───────── */
export function Relics() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Relic | null>(null);

  useGSAP(() => {
    gsap.matchMedia().add(CINEMA, () => {
      const dist = () => track.current!.scrollWidth - window.innerWidth;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, scrub: 1, pin: true, invalidateOnRefresh: true },
        defaults: { ease: 'none' },
      });
      tl.to(track.current, { x: () => -dist() }, 0).to('.colonnade', { x: () => -dist() * 0.35 }, 0);
    });
  }, { scope: root });

  return (
    <section id="relics" ref={root} className="relative overflow-hidden bg-[var(--paper)] md:h-[100svh]">
      {/* background colonnade, slower layer */}
      <div className="colonnade absolute inset-y-0 left-0 hidden md:flex items-end gap-[8vw] pl-[20vw] opacity-25 pointer-events-none">
        {Array.from({ length: 10 }, (_, i) => <Column key={i} className="h-[92vh] w-[12vw]" h={640} />)}
      </div>

      <div ref={track} className="relative flex flex-col md:flex-row md:h-full md:w-max">
        <div className="flex shrink-0 flex-col justify-center gap-6 px-6 pt-28 pb-10 md:w-[62vw] md:px-[7vw] md:py-0">
          <span className="t-label">Chapter II — The relics</span>
          <h2 className="f-serif font-black uppercase leading-[0.85] text-[clamp(3rem,8vw,8.5rem)]">
            Three things<br />he built.
          </h2>
          <p className="caption">Each one began as a problem someone actually had. Each one <b>still glows</b>. Click a relic to open its story.</p>
        </div>

        {RELICS.map((r) => <RelicPanel key={r.id} relic={r} onOpen={() => setOpen(r)} />)}

        <div className="flex shrink-0 flex-col justify-center gap-6 px-6 py-16 md:w-[46vw] md:px-[6vw]">
          <span className="t-label">From the archive</span>
          <ul className="border-t border-[var(--ink)]">
            {ARCHIVE.map((a) => (
              <li key={a.title} className="border-b border-[var(--ink)]">
                <a href={a.href} target={a.href ? '_blank' : undefined} rel="noreferrer"
                  className={`group flex items-baseline justify-between gap-4 py-5 ${a.href ? '' : 'pointer-events-none'}`} data-cursor={a.href ? 'Visit' : undefined}>
                  <span className="f-serif text-[clamp(1.4rem,2.6vw,2.4rem)] leading-tight group-hover:italic transition-all">{a.title}</span>
                  <span className="t-label opacity-60 text-right">{a.kind}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <CaseStudy relic={open} onClose={() => setOpen(null)} onNext={(r) => setOpen(r)} />
    </section>
  );
}

function RelicPanel({ relic, onOpen }: { relic: Relic; onOpen: () => void }) {
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  return (
    <div className="relative flex shrink-0 flex-col items-center justify-end px-6 pb-0 pt-10 md:w-[52vw] md:h-full">
      <motion.button
        onClick={onOpen}
        data-cursor="Open"
        className="relative z-10 w-[min(86vw,520px)] text-left [perspective:900px]"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 16);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 16);
        }}
        onPointerLeave={() => { rx.set(0); ry.set(0); }}
      >
        <motion.div style={{ rotateX: rx, rotateY: ry }} className="panel !shadow-[8px_8px_0_var(--ink),0_0_90px_rgba(255,107,107,0.55)]">
          <motion.div layoutId={`img-${relic.id}`} className="aspect-[16/10] overflow-hidden border-b-2 border-[var(--ink)] bg-[var(--coral)]">
            <img src={relic.image} alt={`${relic.title} screenshot`} className="h-full w-full object-cover object-top" loading="lazy" />
          </motion.div>
          <div className="flex items-end justify-between gap-4 p-4">
            <div>
              <div className="t-label t-coral">{relic.kind}</div>
              <div className="f-serif text-[clamp(1.6rem,2.6vw,2.4rem)] font-black leading-none mt-1">{relic.title}</div>
            </div>
            <span className="f-serif italic text-4xl opacity-30">{relic.no}</span>
          </div>
        </motion.div>
      </motion.button>
      <p className="relative z-10 mt-4 max-w-[480px] text-center text-sm leading-relaxed opacity-80 md:hidden">{relic.blurb}</p>
      <Column className="relative -mt-2 w-[min(70vw,380px)] h-[22vh] md:h-[36vh]" h={300} />
    </div>
  );
}

/* Full-screen case study; the image morphs out of the relic via shared layoutId. */
function CaseStudy({ relic, onClose, onNext }: { relic: Relic | null; onClose: () => void; onNext: (r: Relic) => void }) {
  useEffect(() => {
    if (!relic) return;
    scroller.lenis?.stop();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => { scroller.lenis?.start(); window.removeEventListener('keydown', esc); };
  }, [relic, onClose]);

  const next = relic ? RELICS[(RELICS.indexOf(relic) + 1) % RELICS.length] : null;

  return createPortal(
    <AnimatePresence>
      {relic && (
        <motion.div
          key={relic.id}
          data-lenis-prevent
          className="fixed inset-0 z-[85] overflow-y-auto bg-[var(--paper)] text-[var(--ink)]"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          role="dialog" aria-modal="true" aria-label={relic.title}
        >
          <button onClick={onClose} data-cursor="Close" className="fixed right-5 top-5 z-10 grid h-12 w-12 place-items-center rounded-full border-2 border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors" aria-label="Close">
            <X size={20} />
          </button>
          <div className="mx-auto max-w-6xl px-6 pb-24 pt-24 md:px-10">
            <div className="flex items-baseline gap-4">
              <span className="f-serif italic text-5xl t-coral">{relic.no}</span>
              <span className="t-label">{relic.kind}</span>
            </div>
            <h2 className="f-serif font-black uppercase leading-[0.85] text-[clamp(3rem,9vw,8rem)] mt-2 overflow-hidden">
              <motion.span className="block" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay: 0.15 }}>
                {relic.title}
              </motion.span>
            </h2>
            <motion.div layoutId={`img-${relic.id}`} className="panel mt-10 aspect-[16/9] overflow-hidden">
              <img src={relic.image} alt={`${relic.title} screenshot`} className="h-full w-full object-cover object-top" />
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.8 }}>
              <p className="f-serif italic text-[clamp(1.4rem,2.6vw,2.2rem)] leading-snug mt-12 max-w-4xl">{relic.blurb}</p>
              <div className="mt-14 grid gap-10 md:grid-cols-2">
                <div><div className="t-label t-coral mb-3">The problem</div><p className="text-lg leading-relaxed">{relic.problem}</p></div>
                <div><div className="t-label t-coral mb-3">The build</div><p className="text-lg leading-relaxed">{relic.solution}</p></div>
              </div>
              <div className="mt-14 grid gap-10 md:grid-cols-2">
                <div>
                  <div className="t-label mb-3">Features</div>
                  <ul className="border-t border-[var(--ink)]">
                    {relic.features.map((f) => <li key={f} className="f-serif text-xl border-b border-[var(--ink)] py-3">{f}</li>)}
                  </ul>
                </div>
                <div>
                  <div className="t-label mb-3">Stack</div>
                  <div className="flex flex-wrap gap-2">
                    {relic.stack.map((s) => <span key={s} className="border-2 border-[var(--ink)] px-3 py-1 text-sm font-semibold">{s}</span>)}
                  </div>
                  {relic.github && (
                    <a href={relic.github} target="_blank" rel="noreferrer" data-cursor="GitHub" className="mt-8 inline-flex items-center gap-2 bg-[var(--ink)] text-[var(--paper)] px-5 py-3 font-semibold hover:bg-[var(--coral)] hover:text-[var(--ink)] transition-colors">
                      <GithubIcon size={18} /> View the code <ArrowUpRight size={18} />
                    </a>
                  )}
                </div>
              </div>
              {next && (
                <button onClick={() => onNext(next)} data-cursor="Next" className="group mt-24 w-full border-t-2 border-[var(--ink)] pt-6 text-left">
                  <span className="t-label">Next relic — {next.no}</span>
                  <span className="f-serif block font-black uppercase text-[clamp(2.4rem,7vw,6rem)] leading-none mt-2 group-hover:italic group-hover:text-[var(--coral)] transition-all">{next.title} →</span>
                </button>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.querySelector('.story') ?? document.body,
  );
}

/* ───────── Ch.3 — Hold to Build: fragments of code assemble into an app ───────── */
type Frag = { code: string; from: [number, number, number]; slot: [number, number, number, number]; ui: 'bar' | 'title' | 'search' | 'card' | 'cta'; text?: string };
const FRAGS: Frag[] = [
  { code: 'StatusBar()', from: [-330, -230, -18], slot: [6, 3, 88, 3], ui: 'bar' },
  { code: "AppBar(title: 'Event POS')", from: [200, -250, 14], slot: [6, 9, 88, 8], ui: 'title', text: 'Event POS' },
  { code: "TextField(hint: 'Search')", from: [-380, -40, 10], slot: [6, 20, 88, 6], ui: 'search', text: 'Search items' },
  { code: "Card(Item('Masala chai'))", from: [230, -70, -12], slot: [6, 30, 88, 13], ui: 'card', text: 'Masala chai' },
  { code: "Card(Item('Samosa'))", from: [-330, 160, 16], slot: [6, 46, 88, 13], ui: 'card', text: 'Samosa' },
  { code: "Card(Item('Filter coffee'))", from: [220, 210, -8], slot: [6, 62, 88, 13], ui: 'card', text: 'Filter coffee' },
  { code: "FilledButton('Checkout')", from: [-60, 330, 6], slot: [6, 82, 88, 8], ui: 'cta', text: 'Checkout' },
];

export function HoldToBuild() {
  const p = useMotionValue(0);
  const [built, setBuilt] = useState(false);
  const ctl = useRef<ReturnType<typeof animate> | null>(null);

  const press = () => {
    if (built) return;
    ctl.current?.stop();
    ctl.current = animate(p, 1, {
      duration: (1 - p.get()) * 2.4, ease: 'linear',
      onComplete: () => { setBuilt(true); navigator.vibrate?.(30); },
    });
  };
  const release = () => {
    if (built) return;
    ctl.current?.stop();
    ctl.current = animate(p, 0, { duration: p.get() * 0.9, ease: 'easeOut' });
  };
  const reset = () => { setBuilt(false); ctl.current?.stop(); ctl.current = animate(p, 0, { duration: 0.8, ease: 'easeInOut' }); };

  const pct = useTransform(p, (v) => `${Math.round(v * 100)}%`);

  return (
    <section id="build" className="relative overflow-hidden bg-[var(--ink)] text-[var(--paper)] py-28 md:py-20 md:min-h-[100svh]">
      <div className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-10 px-6 md:min-h-[calc(100svh-10rem)] md:grid-cols-[1fr_1.1fr] md:grid-rows-[auto_auto] md:content-center md:px-10">
        <div className="relative z-10 md:row-start-1">
          <span className="t-label opacity-70">Chapter III — Hold to build</span>
          <h2 className="f-serif font-black uppercase leading-[0.85] text-[clamp(3rem,7vw,7rem)] mt-4">
            Every app<br />starts in <span className="italic font-light normal-case">pieces</span>.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed opacity-80">
            Widgets, state, a little patience. Press and hold — watch scattered fragments of Flutter code become a working screen.
          </p>
        </div>

        <div className="relative z-10 order-last flex items-center gap-6 md:order-none md:col-start-1 md:row-start-2 md:self-start">
            <button
              data-cursor={built ? 'Again' : 'Hold'}
              onPointerDown={press} onPointerUp={release} onPointerLeave={release} onPointerCancel={release}
              onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(); } }}
              onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') release(); }}
              onClick={() => built && reset()}
              onContextMenu={(e) => e.preventDefault()}
              className="relative grid h-36 w-36 shrink-0 select-none place-items-center rounded-full bg-[var(--paper)] text-[var(--ink)] touch-none"
              aria-label={built ? 'Reset the build' : 'Press and hold to build the app'}
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden>
                <circle cx="50" cy="50" r="47" fill="none" stroke="#12100e" strokeOpacity="0.15" strokeWidth="3" />
                <motion.circle cx="50" cy="50" r="47" fill="none" stroke="#ff6b6b" strokeWidth="3" style={{ pathLength: p }} />
              </svg>
              <span className="t-label text-center leading-tight">{built ? <>Build<br />again</> : <>Hold &<br />build</>}</span>
            </button>
            <div>
              <motion.div className="f-serif text-5xl tabular-nums">{pct}</motion.div>
              <div className="t-label opacity-60 mt-1">{built ? 'Build succeeded ✓' : 'compiling…'}</div>
            </div>
        </div>

        <div className="relative mx-auto h-[500px] w-[260px] md:col-start-2 md:row-span-2 md:row-start-1 md:h-[620px] md:w-[310px]">
          <div className="absolute inset-0 rounded-[44px] border-2 border-[var(--paper)] bg-[#1b1814]" />
          <div className="absolute left-1/2 top-3 h-5 w-24 -translate-x-1/2 rounded-full bg-[var(--ink)] border border-[rgba(241,234,218,0.3)] z-10" />
          {FRAGS.map((f, i) => <Fragment key={i} f={f} p={p} i={i} />)}
          <AnimatePresence>
            {built && (
              <motion.div
                className="absolute -right-6 -top-6 z-20 rotate-12 border-2 border-[var(--coral)] px-3 py-2 t-label text-[var(--coral)] bg-[var(--ink)]"
                initial={{ scale: 2.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              >
                Shipped
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Fragment({ f, p, i }: { f: Frag; p: MotionValue<number>; i: number }) {
  // each fragment starts later and lands earlier → a staggered assembly
  const k = Math.min(1, window.innerWidth / 1100); // keep the scatter on-screen on phones
  const a = i * 0.06;
  const b = Math.min(1, 0.55 + i * 0.06);
  const x = useTransform(p, [a, b], [f.from[0] * k, 0], { clamp: true });
  const y = useTransform(p, [a, b], [f.from[1] * k, 0], { clamp: true });
  const rotate = useTransform(p, [a, b], [f.from[2], 0], { clamp: true });
  const codeO = useTransform(p, [b - 0.08, b], [1, 0], { clamp: true });
  const uiO = useTransform(p, [b - 0.08, b], [0, 1], { clamp: true });
  const [l, t, w, h] = f.slot;

  return (
    <motion.div className="absolute" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%`, x, y, rotate }}>
      <motion.div style={{ opacity: codeO }} className="absolute left-0 top-0 whitespace-nowrap border border-[rgba(241,234,218,0.5)] bg-[var(--ink)] px-2 py-1 f-mono text-[11px] text-[var(--paper)]">
        {f.code}
      </motion.div>
      <motion.div style={{ opacity: uiO }} className="absolute inset-0">
        {f.ui === 'bar' && <div className="flex h-full items-center justify-between px-2 text-[10px] opacity-70"><span>9:41</span><span>● ● ●</span></div>}
        {f.ui === 'title' && <div className="flex h-full items-center f-serif text-2xl font-black">{f.text}</div>}
        {f.ui === 'search' && <div className="flex h-full items-center rounded-full border border-[rgba(241,234,218,0.35)] px-4 text-xs opacity-70">⌕ {f.text}</div>}
        {f.ui === 'card' && (
          <div className="flex h-full items-center gap-3 rounded-2xl bg-[rgba(241,234,218,0.08)] px-3">
            <div className="h-10 w-10 rounded-xl bg-[rgba(255,107,107,0.85)]" />
            <div className="flex-1"><div className="text-sm font-semibold">{f.text}</div><div className="text-[11px] opacity-60">Tap to add</div></div>
            <div className="grid h-7 w-7 place-items-center rounded-full border border-[rgba(241,234,218,0.4)] text-sm">+</div>
          </div>
        )}
        {f.ui === 'cta' && <div className="flex h-full items-center justify-center rounded-full bg-[var(--coral)] font-semibold text-[var(--ink)]">{f.text}</div>}
      </motion.div>
    </motion.div>
  );
}

