import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { Backdrop, GithubIcon, HobbyArt, LinkedinIcon, Portrait } from '../art';
import { CINEMA, CONTACT_ENDPOINT, LINKS, PHONE, goTo, popIn, type JourneyItem } from '../content';
import { useContent } from '../store';
import { Magnetic, Reveal } from '../ui';

const EASE = [0.2, 0.7, 0.2, 1] as const;
const SIZE = { wide: 'md:col-span-4', tall: 'md:col-span-2 md:row-span-2', sq: 'md:col-span-2' } as const;

/* ───────── Ch.4 — The Journey: comic-page panels with inner parallax ───────── */
export function Journey() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(CINEMA, () => {
      gsap.utils.toArray<HTMLElement>('.panel-inner').forEach((el) => {
        gsap.fromTo(el, { yPercent: -12 }, {
          yPercent: 12, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    });
    // Phones: years stamp down, captions pop in after them.
    gsap.matchMedia().add(PHONE, () => {
      const q = (s: string) => root.current!.querySelectorAll(s);
      popIn(q('.outline-text'), { scale: 1.8, rotate: -10, y: 0, skewX: 0 });
      popIn(q('.panel .caption'), { rotate: 3 });
    });
  }, { scope: root });

  const panels = useContent((s) => s.journey);
  return (
    <section id="journey" ref={root} className="isolate relative bg-[var(--paper)] px-5 py-28 md:px-10 md:py-40">
      <Backdrop tone="sky" />
      <div className="mx-auto max-w-7xl">
        <Reveal><span className="t-label">Chapter IV — The journey</span></Reveal>
        <Reveal delay={0.1}>
          <h2 className="f-serif font-black uppercase leading-[0.85] text-[clamp(3rem,8vw,8rem)] mt-4">How he<br />got <span className="italic font-light normal-case">here</span>.</h2>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-6 md:auto-rows-[minmax(230px,auto)] md:grid-flow-dense">
          {panels.slice(0, 1).map((j, i) => <Panel key={i} j={j} i={i} />)}
          <ComicCell className="md:col-span-2 md:row-span-2 min-h-[380px]" i={1}>
            <div className="panel-inner absolute inset-[-14%_0] halftone"><Portrait className="absolute inset-0 h-full w-full" /></div>
            <p className="caption absolute left-3 top-3 !max-w-[220px] !text-[11px]">The one behind <b>the screen</b>.</p>
          </ComicCell>
          {panels.slice(1).map((j, i) => <Panel key={i + 1} j={j} i={i + 2} />)}
        </div>
      </div>
    </section>
  );
}

function ComicCell({ children, className = '', i }: { children: React.ReactNode; className?: string; i: number }) {
  return (
    <motion.div
      className={`panel ${className}`}
      style={{ rotate: i % 2 ? 0.6 : -0.6 }}
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Panel({ j, i }: { j: JourneyItem; i: number }) {
  const hatch = ['url(#h-light)', 'url(#h-mid)', 'url(#h-light)', 'url(#h-mid)', 'url(#h-light)'][i % 5];
  return (
    <ComicCell className={`${SIZE[j.size]} min-h-[230px]`} i={i}>
      <svg className="panel-inner absolute inset-[-14%_0] h-[128%] w-full opacity-30" aria-hidden><rect width="100%" height="100%" fill={hatch} /></svg>
      <div className="relative flex h-full flex-col justify-between p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <span className="f-serif font-black text-[clamp(3rem,6vw,5.5rem)] leading-none outline-text">{j.year}</span>
          <span className="t-label bg-[var(--paper)] border border-[var(--ink)] px-2 py-1 text-right">{j.org}</span>
        </div>
        <div className="caption !max-w-[420px] self-start">
          <span className="block f-serif !normal-case !tracking-normal text-xl font-black mb-1">{j.title}</span>
          {j.text}
        </div>
      </div>
    </ComicCell>
  );
}

/* ───────── Ch.5 — The Toolkit: bento + velocity marquee ───────── */
const BENTO = ['md:col-span-4 md:row-span-2 bg-[#2b0f0c]', 'md:col-span-2 md:row-span-2', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2 bg-[var(--paper-2)]'];

export function Toolkit() {
  const TOOLKIT = useContent((s) => s.toolkit);
  return (
    <section id="toolkit" className="isolate relative overflow-hidden bg-[var(--paper)] pb-28 md:pb-40">
      <Backdrop tone="lilac" />
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal><span className="t-label">Chapter V — The toolkit</span></Reveal>
        <Reveal delay={0.1}><h2 className="f-serif font-black uppercase leading-[0.85] text-[clamp(3rem,8vw,8rem)] mt-4">What he<br />builds <span className="italic font-light normal-case">with</span>.</h2></Reveal>

        <div className="mt-16 grid gap-4 md:grid-cols-6 md:auto-rows-[minmax(170px,auto)]">
          {TOOLKIT.map((t, i) => (
            <motion.div
              key={i}
              className={`tk-card sv-btn isolate group relative flex flex-col justify-between border-2 border-[var(--ink)] p-6 ${BENTO[i % BENTO.length]}`}
              initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
              whileHover={{ y: -6 }}
            >
              <div className="flex items-center justify-between">
                <span className="t-label">{String(i + 1).padStart(2, '0')} / {t.title}</span>
                <span className="h-2 w-2 rounded-full bg-[var(--coral)] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <ul className={`mt-6 flex flex-wrap gap-x-4 gap-y-1 f-serif ${i === 0 ? 'text-[clamp(1.8rem,3.6vw,3.4rem)]' : 'text-2xl'} leading-tight`}>
                {t.items.map((s, k) => (
                  <li key={k} className="hover:text-[var(--coral)] hover:italic transition-all">{s}{k < t.items.length - 1 && <span className="opacity-30">,</span>}</li>
                ))}
              </ul>
            </motion.div>
          ))}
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

/* ───────── Ch.6 — The Creed: giant motto fills with ink as you scroll ───────── */
/* ───────── Ch.6 — Off the clock: hobbies as three printed cards ───────── */
export function Hobbies() {
  const root = useRef<HTMLElement>(null);
  const HOBBIES = useContent((s) => s.hobbies);
  useGSAP(() => {
    gsap.matchMedia().add(PHONE, () => popIn(root.current!.querySelectorAll('.hobby'), { rotate: -4 }));
  }, { scope: root });

  return (
    <section id="hobbies" ref={root} className="isolate relative overflow-hidden bg-[var(--paper)] px-5 py-28 md:px-10 md:py-40">
      <Backdrop tone="dawn" />
      <div className="mx-auto max-w-7xl">
        <Reveal><span className="t-label">Chapter VI — Off the clock</span></Reveal>
        <Reveal delay={0.1}><h2 className="f-serif font-black uppercase leading-[0.85] text-[clamp(3rem,8vw,8rem)] mt-4">When the<br />laptop <span className="italic font-light normal-case">closes</span>.</h2></Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {HOBBIES.map(({ art, title, text }, i) => (
            <motion.article
              key={i}
              className="hobby panel flex min-h-[340px] flex-col justify-between bg-[#141210] p-7"
              style={{ rotate: i % 2 ? 0.8 : -0.8 }}
              initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
            >
              <div className="flex items-start justify-between">
                <span className="t-label opacity-60">Off the clock</span>
                <span className="f-serif font-black text-5xl leading-none outline-text">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <HobbyArt kind={art} className="hobby-art mt-6 w-full" />
              <div className="caption !max-w-none mt-6">
                <span className="block f-serif !normal-case !tracking-normal text-2xl font-black mb-1">{title}</span>
                {text}
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal delay={0.2}><p className="mt-14 text-center f-serif italic text-[clamp(1.3rem,2.4vw,2rem)]">…and whatever's around the <span className="t-coral">next corner</span>.</p></Reveal>
      </div>
    </section>
  );
}

export function Motto() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(CINEMA, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=140%', scrub: 1, pin: true } });
      tl.to('.fill-1', { backgroundPosition: '0% 0', ease: 'none' })
        .to('.fill-2', { backgroundPosition: '0% 0', ease: 'none' })
        .from('.creed-col', { opacity: 0, y: 40, stagger: 0.15 }, '-=0.3');
    });
    // Phones: each line fills with ink as it crosses the screen, creed columns pop.
    gsap.matchMedia().add(PHONE, () => {
      ['.fill-1', '.fill-2'].forEach((s) => gsap.fromTo(s, { backgroundPosition: '100% 0' }, {
        backgroundPosition: '0% 0', ease: 'none', scrollTrigger: { trigger: s, start: 'top 88%', end: 'top 40%', scrub: true },
      }));
      popIn(root.current!.querySelectorAll('.creed-col'), { rotate: -3 });
    });
  }, { scope: root });

  return (
    <section id="motto" ref={root} className="isolate relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[var(--coral)] px-5 py-28 md:px-10">
      <Backdrop tone="sunset" />
      <span className="t-label text-center">Chapter VII — The creed</span>
      <h2 className="f-serif font-black uppercase text-center leading-[0.86] text-[clamp(3.2rem,11.5vw,12rem)] mt-6">
        <span className="fill-text fill-1 block" data-text="Ship now.">Ship now.</span>
        <span className="fill-text fill-2 block" data-text="Refactor later.">Refactor later.</span>
      </h2>
      <div className="mx-auto mt-14 grid max-w-5xl gap-8 text-center md:grid-cols-3">
        {[
          ['The craft', 'Details nobody asked for — done anyway.'],
          ['The method', 'Design it, build it, ship it, then make it better.'],
          ['The promise', 'If it lives on a screen, it should feel good to touch.'],
        ].map(([h, t]) => (
          <div key={h} className="creed-col">
            <div className="t-label mb-2">{h}</div>
            <p className="f-serif italic text-xl leading-snug">{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Ch.7 — Epilogue: contact ───────── */
const EMPTY = { name: '', email: '', mobile: '', subject: '', message: '' };

export function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [time, setTime] = useState(() => clock());

  useEffect(() => {
    const t = setInterval(() => setTime(clock()), 15000);
    return () => clearInterval(t);
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    // Honeypot: people never see the "website" field, bots fill it. Pretend success, send nothing.
    if ((e.currentTarget as HTMLFormElement).website.value) { toast.success('Message sent — I’ll write back soon.'); setForm(EMPTY); return; }
    setSending(true);
    try {
      await fetch(CONTACT_ENDPOINT, {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(form).toString(),
      });
      toast.success('Message sent — I’ll write back soon.');
      setForm(EMPTY);
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const field = (id: keyof typeof EMPTY, label: string, type = 'text', required = true, auto = 'off') => (
    <label className="block">
      <span className="t-label opacity-60">{label}</span>
      <input id={`c-${id}`} name={id} type={type} required={required} autoComplete={auto} value={form[id]} className="field"
        onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))} />
    </label>
  );

  return (
    <section id="contact" className="isolate relative overflow-hidden bg-[var(--paper)] text-[var(--ink)]">
      <Backdrop tone="night" />
      <div className="mx-auto grid max-w-7xl gap-16 px-5 pt-32 pb-20 md:grid-cols-[1.15fr_1fr] md:px-10 md:pt-44">
        <div>
          <span className="t-label opacity-60">Chapter VIII — Epilogue</span>
          <motion.h2 className="f-serif font-black uppercase leading-[0.84] text-[clamp(3.4rem,9vw,9rem)] mt-4"
            initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}>
            {['Let’s build', 'something.'].map((l, li) => (
              <span key={l} className="block overflow-hidden pb-[0.05em]">
                <motion.span className={`block ${li ? 'italic font-light normal-case t-coral' : ''}`}
                  variants={{ hidden: { y: '105%' }, show: { y: 0, transition: { duration: 1, delay: li * 0.12, ease: EASE } } }}>{l}</motion.span>
              </span>
            ))}
          </motion.h2>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-2 border border-[rgba(241,234,218,0.3)] px-3 py-2 t-label">
              <span className="h-2 w-2 rounded-full bg-[var(--sun)] animate-pulse" /> Open to full-time roles, internships & freelance
            </span>
            <span className="t-label opacity-70">Tirupati, IN — {time}</span>
          </div>
          <div className="mt-10 flex gap-4">
            {([[LINKS.github, GithubIcon, 'GitHub'], [LINKS.linkedin, LinkedinIcon, 'LinkedIn']] as const).map(([href, Icon, l]) => (
              <Magnetic key={l}>
                <a href={href} target="_blank" rel="noreferrer" data-cursor={l} aria-label={l}
                  className="sv-btn grid h-14 w-14 place-items-center rounded-full border border-[rgba(241,234,218,0.35)] hover:bg-[var(--paper)] hover:text-[var(--ink)] transition-colors">
                  <Icon size={20} />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="space-y-6 self-end">
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />
          <div className="grid gap-6 sm:grid-cols-2">
            {field('name', 'Your name', 'text', true, 'name')}
            {field('email', 'Email', 'email', true, 'email')}
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {field('mobile', 'Phone / WhatsApp', 'tel', false, 'tel')}
            {field('subject', 'Subject')}
          </div>
          <label className="block">
            <span className="t-label opacity-60">Tell me about it</span>
            <textarea id="c-message" name="message" required rows={4} value={form.message} className="field resize-none"
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} />
          </label>
          <Magnetic strength={0.25}>
            <button type="submit" disabled={sending} data-cursor="Send"
              className="sv-btn mt-4 grid h-36 w-36 place-items-center rounded-full bg-[var(--coral)] text-[#12100e] font-semibold transition-transform hover:scale-105 disabled:opacity-60">
              <span className="t-label text-center leading-tight">{sending ? 'Sending…' : <>Send it <ArrowUpRight className="mx-auto mt-1" size={18} /></>}</span>
            </button>
          </Magnetic>
        </form>
      </div>

      <footer className="border-t border-[rgba(241,234,218,0.15)] px-5 pb-16 pt-10 md:px-10">
        <div className="f-serif font-black uppercase leading-none text-center whitespace-nowrap text-[clamp(2.2rem,9.6vw,12rem)] tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(241,234,218,0.35)] select-none">
          Sree Mohanesh
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 t-label opacity-60">
          <span>© {new Date().getFullYear()} Buduru Sree Mohanesh — made line by line</span>
          <span className="flex gap-6">
            <button className="link-u" onClick={() => goTo('title')}>Back to the beginning ↑</button>
          </span>
        </div>
      </footer>
    </section>
  );
}

function clock() {
  return new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).format(new Date()) + ' IST';
}
