import { useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { X } from 'lucide-react';
import { Backdrop } from '../art';
import { CYAN, RED, SUN, goTo } from '../content';
import { useContent } from '../store';
import { ChapterMark, Pop, Reveal } from '../ui';

const EASE = [0.2, 0.7, 0.2, 1] as const;
const SPRING = { type: 'spring', stiffness: 420, damping: 22 } as const;
const BENTO = ['md:col-span-4 md:row-span-2 bg-[#2b0f0c]', 'md:col-span-2 md:row-span-2', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2 bg-[var(--paper-2)]'];
const INKS = [SUN, CYAN, RED];

/** "Node.js" and "Node" are one tool, and "Firebase" covers "Firebase Realtime DB". */
const norm = (s: string) => s.toLowerCase().replace(/\.js$/, '');
const covers = (used: string, tool: string) => used === tool || used.startsWith(`${tool} `);
/** True of this site, but too long for its line in the archive list. */
const ALSO: Record<string, string[]> = { 'This portfolio': ['TypeScript', 'Vite', 'Tailwind'] };

/** Everything he has built, with the tools that went into it: straight from the projects and the archive. */
function useBuilds() {
  const relics = useContent((s) => s.relics), archive = useContent((s) => s.archive);
  return [
    ...relics.map((r) => ({ title: r.title, to: `relic-${r.id}`, uses: r.stack })),
    ...archive.map((a) => ({ title: a.title, to: 'archive', uses: [...a.kind.split(' · '), ...(ALSO[a.title] ?? [])] })),
  ].map((b) => ({ ...b, uses: b.uses.map(norm) }));
}

/* ───────── Ch.5 — The Toolkit: put tools on the bench, see what he made with them ───────── */
export function Toolkit() {
  const TOOLKIT = useContent((s) => s.toolkit);
  const builds = useBuilds();
  const [bench, setBench] = useState(['Flutter', 'Firebase']);
  const made = bench.length ? builds.filter((b) => bench.every((t) => b.uses.some((u) => covers(u, norm(t))))) : [];
  const toggle = (t: string) => setBench((b) => (b.includes(t) ? b.filter((x) => x !== t) : [...b, t].slice(-3))); // three fit; the oldest falls off
  const pitch = () => {
    window.dispatchEvent(new CustomEvent('pitch', { detail: `Something with ${bench.join(' + ')}` }));
    goTo('contact');
  };

  return (
    <section id="toolkit" className="isolate relative overflow-clip bg-[var(--paper)] pb-28 pt-20 md:pb-40 md:pt-28">
      <Backdrop tone="lilac" />
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal><ChapterMark no="V" name="The toolkit" /></Reveal>
        <Reveal delay={0.1}><h2 className="f-serif font-black uppercase leading-[0.85] text-[clamp(3rem,8vw,8rem)] mt-4"><Pop>What he</Pop><br /><Pop>builds</Pop> <span className="italic font-light normal-case"><Pop>with</Pop></span>.</h2></Reveal>
        <Reveal delay={0.2}><p className="mt-6 text-lg opacity-80">Pick up to three tools and see what he made with them.</p></Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-6 md:auto-rows-[minmax(170px,auto)]">
          {TOOLKIT.map((t, i) => (
            <motion.div
              key={i}
              className={`tk-card sv-btn isolate relative flex flex-col justify-between border-2 border-[var(--ink)] p-6 ${BENTO[i % BENTO.length]}`}
              initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
            >
              <span className="t-label">{String(i + 1).padStart(2, '0')} / {t.title}</span>
              <div role="group" aria-label={t.title} className={`mt-6 flex flex-wrap f-serif leading-none ${i === 0 ? 'gap-3 text-[clamp(1.6rem,3vw,2.7rem)]' : 'gap-2.5 text-[1.35rem]'}`}>
                {t.items.map((s, k) => {
                  const on = bench.includes(s);
                  return (
                    <motion.button
                      key={s} type="button" aria-pressed={on} onClick={() => toggle(s)} whileTap={{ scale: 0.92 }}
                      animate={{ rotate: on ? (k % 2 ? 2.5 : -2.5) : 0, y: on ? -3 : 0 }} transition={SPRING}
                      className={`border-2 ${i === 0 ? 'px-4 pb-3 pt-2.5' : 'px-3 pb-2.5 pt-2'} ${on ? 'border-[#12100e] font-black text-[#12100e] shadow-[4px_4px_0_#0e0d0c,4px_4px_0_2px_var(--ink)]' : 'border-[rgba(241,234,218,0.45)] bg-[#141210] hover:border-[var(--sun)] hover:text-[var(--sun)]'}`}
                      style={on ? { background: INKS[(i + k) % 3] } : undefined}
                    >{s}</motion.button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* the bench stays in reach while the cards scroll by */}
        <div className="sticky bottom-3 z-20 mt-6 border-2 border-[var(--ink)] bg-[#0e0d0c] p-4 shadow-[-5px_-4px_0_var(--cyan),6px_6px_0_var(--magenta)] md:bottom-[76px] md:flex md:min-h-[92px] md:items-center md:gap-8 md:px-6">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
            <span className="t-label mr-1 opacity-60 max-md:sr-only">On the bench</span>
            <AnimatePresence mode="popLayout" initial={false}>
              {bench.map((t, i) => (
                <motion.button key={t} layout type="button" onClick={() => toggle(t)} aria-label={`Take ${t} off the bench`}
                  initial={{ y: -40, opacity: 0, rotate: -14 }} animate={{ y: 0, opacity: 1, rotate: i % 2 ? 2 : -2 }} exit={{ y: 40, opacity: 0, rotate: 20 }} transition={SPRING}
                  className="flex items-center gap-1.5 bg-[var(--ink)] py-1 pl-2.5 pr-1.5 font-semibold text-[#12100e]">{t}<X size={14} aria-hidden /></motion.button>
              ))}
            </AnimatePresence>
            {!bench.length && <span className="py-1 opacity-60">empty</span>}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[rgba(241,234,218,0.25)] pt-3 md:mt-0 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <span role="status" className={made.length ? 'sr-only' : ''}>
              {made.length ? `Made with these: ${made.map((m) => m.title).join(', ')}` : bench.length ? <>{bench.length > 1 ? 'A new mix.' : 'Ready for the next project.'} <b>What would you make with it?</b></> : 'Pick a tool to start.'}
            </span>
            {made.length > 0 && <span className="t-label opacity-60" aria-hidden>made</span>}
            <AnimatePresence mode="popLayout" initial={false}>
              {made.map((m, i) => (
                <motion.button key={m.title} layout type="button" onClick={() => goTo(m.to)} data-cursor="See it"
                  initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: i % 2 ? 1.5 : -1.5 }} exit={{ scale: 0 }} transition={SPRING}
                  className="border-2 border-[#12100e] bg-[var(--sun)] px-3 pb-1.5 pt-1 f-serif text-lg font-black text-[#12100e]">{m.title}</motion.button>
              ))}
            </AnimatePresence>
            {bench.length > 0 && !made.length && <button type="button" onClick={pitch} className="border-2 border-[#12100e] bg-[var(--coral)] px-3 py-1.5 font-semibold text-[#12100e]">Pitch it to him</button>}
          </div>
        </div>
      </div>
      <VelocityMarquee />
    </section>
  );
}

function VelocityMarquee() {
  const MARQUEE = useContent((s) => s.marquee);
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const skew = useTransform(vel, [-2000, 0, 2000], [8, 0, -8], { clamp: true });
  const row = useRef<HTMLDivElement>(null);

  useAnimationFrame((_, dt) => {
    const w = row.current ? row.current.scrollWidth / 2 : 1;
    const boost = 1 + Math.min(6, Math.abs(vel.get()) / 400);
    const dir = vel.get() < 0 ? 1 : -1;
    let next = x.get() + dir * 0.06 * dt * boost;
    if (next <= -w) next += w;
    if (next > 0) next -= w;
    x.set(next);
  });

  const words = [...MARQUEE, ...MARQUEE];
  return (
    <div className="mt-24 border-y-2 border-[var(--ink)] py-5 overflow-hidden" aria-hidden>
      <motion.div ref={row} className="flex w-max gap-10 whitespace-nowrap" style={{ x, skewX: skew }}>
        {words.map((w, i) => (
          <span key={i} className={`f-serif font-black uppercase text-[clamp(3rem,7vw,6.5rem)] leading-none ${i % 2 ? 'outline-text' : ''}`}>
            {w} <span className="t-coral not-italic">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
