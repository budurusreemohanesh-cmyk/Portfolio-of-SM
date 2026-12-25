import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { Backdrop, GithubIcon } from '../art';
import { PHONE, SUN, imageSrc, popIn, scroller, type Relic } from '../content';
import { useContent } from '../store';
import { ChapterMark, Pop } from '../ui';
import { Demo } from './Demos';

const COUNT: Record<number, string> = { 1: 'One', 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight' };

/* ───────── Ch.2 — The Relics: projects hang two to a drying line ───────── */
export function Relics() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Relic | null>(null);
  const RELICS = useContent((s) => s.relics);
  const ARCHIVE = useContent((s) => s.archive);

  // Cards arrive from alternating sides; on phones the heading and archive rows do too.
  useGSAP(() => {
    const q = (sel: string) => root.current!.querySelectorAll(sel);
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      q('.relic-wrap').forEach((el, i) => popIn([el], { x: i % 2 ? 110 : -110, rotate: i % 2 ? 6 : -6, y: 40 }));
    });
    gsap.matchMedia().add(PHONE, () => {
      popIn(q('.relics-intro > *'), { x: -60, skewX: -16 });
      popIn(q('.archive-row'), { x: 50, y: 0, skewX: 0 });
    });
  }, { scope: root });

  return (
    <section id="relics" ref={root} className="relics isolate relative overflow-clip bg-[var(--paper)] pt-28 md:pt-36">
      <Backdrop tone="lemon" />
      <div className="relics-intro flex flex-col gap-6 px-6 pb-10 md:px-[4vw]">
        <ChapterMark no="II" name="The relics" />
        <h2 className="f-serif font-black uppercase leading-[0.85] text-[clamp(3rem,8vw,8.5rem)]">
          <Pop>{`${COUNT[RELICS.length] ?? RELICS.length} things`}</Pop><br /><Pop>he built.</Pop>
        </h2>
        <p className="caption">Each one began as a problem someone actually had. Each one <b>still glows</b>. Play with them here, or open one for the full story.</p>
      </div>

      <div className="grid md:grid-cols-2">
        {RELICS.map((r, i) => <RelicPanel key={r.id} i={i} relic={r} onOpen={() => setOpen(r)} />)}
      </div>

      <div id="archive" className="px-6 pb-28 pt-24 md:px-[4vw] md:pb-36">
        <span className="t-label">From the archive</span>
        <ul className="mt-6 border-t border-[var(--ink)]">
          {ARCHIVE.map((a, i) => (
            <li key={i} className="archive-row border-b border-[var(--ink)]">
              <a href={a.href} target={a.href ? '_blank' : undefined} rel="noreferrer"
                className={`group flex items-baseline justify-between gap-4 py-5 ${a.href ? '' : 'pointer-events-none'}`} data-cursor={a.href ? 'Visit' : undefined}>
                <span className="f-serif text-[clamp(1.4rem,2.6vw,2.4rem)] leading-tight group-hover:italic transition-all">{a.title}</span>
                <span className="t-label opacity-60 text-right">{a.kind}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <CaseStudy relic={open} onClose={() => setOpen(null)} onNext={(r) => setOpen(r)} />
    </section>
  );
}

/** Clothes peg gripping the top edge of a card. */
function Peg({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 20 48" preserveAspectRatio="none" className={`pointer-events-none absolute -top-9 z-20 h-11 w-6 lg:-top-8 lg:h-14 lg:w-7 ${className}`} aria-hidden>
      <path d="M4,2 H9 V46 H6 L4,30Z M16,2 H11 V46 H14 L16,30Z" fill={SUN} stroke="#12100e" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M2.5,17 H17.5 M2.5,21 H17.5" stroke="#12100e" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function RelicPanel({ relic, i, onOpen }: { relic: Relic; i: number; onOpen: () => void }) {
  // Cards swing on the line when the page moves, each with its own weight.
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const speed = useVelocity(scrollY);
  const swing = useSpring(useTransform(speed, [-3000, 3000], reduced ? [0, 0] : [-4, 4]), { stiffness: 60 + i * 14, damping: 5, mass: 0.9 });
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  return (
    <div id={`relic-${relic.id}`} className="relic-wrap relative flex shrink-0 flex-col items-center px-6 pb-20 pt-[var(--line)] md:pb-24">
      <svg viewBox="0 0 100 24" preserveAspectRatio="none" className="absolute inset-x-0 top-[calc(var(--line)-22px)] h-6 w-full" aria-hidden>
        <path d="M0,2 Q50,30 100,2" fill="none" stroke="var(--ink)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <motion.div
        className="relative z-10 w-[var(--card)] origin-top text-left [perspective:900px]"
        style={{ rotate: swing }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
        }}
        onPointerLeave={() => { rx.set(0); ry.set(0); }}
      >
        <Peg className="left-[14%]" /><Peg className="right-[14%]" />
        <motion.div style={{ rotateX: rx, rotateY: ry }} className="panel !shadow-[-6px_-5px_0_var(--cyan),8px_8px_0_var(--magenta)]">
          <motion.div layoutId={`img-${relic.id}`} className="aspect-[16/10] overflow-hidden border-b-2 border-[var(--ink)] bg-[var(--coral)]">
            <Demo id={relic.id} fallback={<img src={imageSrc(relic.image)} alt={`${relic.title} screenshot`} className="h-full w-full object-cover object-top" loading="lazy" />} />
          </motion.div>
          <button type="button" onClick={onOpen} data-cursor="Open" className="flex w-full items-end justify-between gap-4 p-4 text-left">
            <div className="min-w-0">
              <div className="t-label t-coral">{relic.kind}</div>
              <div className="f-serif text-[clamp(1.6rem,2.6vw,2.4rem)] font-black leading-none mt-1">{relic.title}</div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {relic.stack.slice(0, 4).map((s) => <span key={s} className="border border-[rgba(241,234,218,0.45)] px-2 py-0.5 text-[11px] font-semibold">{s}</span>)}
              </div>
            </div>
            <span className="f-serif italic text-4xl opacity-30">{relic.no}</span>
          </button>
        </motion.div>
      </motion.div>
      <p className="relative z-10 mt-6 max-w-[480px] text-center text-sm leading-relaxed opacity-80">{relic.blurb.replace(/-/g, '\u2011')}</p>
      <div className="relative z-10 mt-3 flex items-center gap-5 t-label">
        <button onClick={onOpen} className="underline decoration-[var(--coral)] decoration-2 underline-offset-4 hover:text-[var(--coral)]">Read the story</button>
        <Links relic={relic} />
      </div>
    </div>
  );
}

function Links({ relic }: { relic: Relic }) {
  const cls = 'inline-flex items-center gap-1 hover:text-[var(--coral)]';
  return <>
    {relic.live && <a href={relic.live} target="_blank" rel="noreferrer" data-cursor="Visit" className={cls}>Live <ArrowUpRight size={13} /></a>}
    {relic.github && <a href={relic.github} target="_blank" rel="noreferrer" data-cursor="GitHub" className={cls}>Code <ArrowUpRight size={13} /></a>}
  </>;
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

  const RELICS = useContent((s) => s.relics);
  const next = relic ? RELICS[(RELICS.indexOf(relic) + 1) % RELICS.length] : null;

  return createPortal(
    <AnimatePresence>
      {relic && (
        <motion.div
          key={relic.id}
          data-lenis-prevent
          className="isolate fixed inset-0 z-[85] overflow-y-auto bg-[var(--paper)] text-[var(--ink)]"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          role="dialog" aria-modal="true" aria-label={relic.title}
        >
          <div className="pointer-events-none fixed inset-0 -z-10"><Backdrop tone="sky" /></div>
          <button onClick={onClose} data-cursor="Close" className="fixed right-5 top-5 z-10 grid h-12 w-12 place-items-center rounded-full border-2 border-[var(--ink)] bg-[var(--paper)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors" aria-label="Close">
            <X size={20} />
          </button>
          <div className="mx-auto max-w-6xl px-6 pb-24 pt-24 md:px-10">
            <div className="flex items-baseline gap-4">
              <span className="f-serif italic text-5xl t-coral">{relic.no}</span>
              <span className="t-label">{relic.kind}</span>
            </div>
            <h2 className="f-serif font-black uppercase leading-[0.85] text-[clamp(2.2rem,9vw,8rem)] mt-2 overflow-hidden break-words">
              <motion.span className="block" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay: 0.15 }}>
                {relic.title}
              </motion.span>
            </h2>
            <motion.div layoutId={`img-${relic.id}`} className="panel mt-10 aspect-[16/9] overflow-hidden">
              <img src={imageSrc(relic.image)} alt={`${relic.title} screenshot`} className="h-full w-full object-cover object-top" />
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
                  <div className="mt-8 flex flex-wrap gap-4">
                    {relic.live && (
                      <a href={relic.live} target="_blank" rel="noreferrer" data-cursor="Visit" className="sv-btn inline-flex items-center gap-2 bg-[var(--coral)] text-[#12100e] px-5 py-3 font-semibold hover:bg-[var(--ink)] transition-colors">
                        Try it live <ArrowUpRight size={18} />
                      </a>
                    )}
                    {relic.github && (
                      <a href={relic.github} target="_blank" rel="noreferrer" data-cursor="GitHub" className="sv-btn inline-flex items-center gap-2 bg-[var(--ink)] text-[var(--paper)] px-5 py-3 font-semibold hover:bg-[var(--coral)] hover:text-[#12100e] transition-colors">
                        <GithubIcon size={18} /> View the code <ArrowUpRight size={18} />
                      </a>
                    )}
                  </div>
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
