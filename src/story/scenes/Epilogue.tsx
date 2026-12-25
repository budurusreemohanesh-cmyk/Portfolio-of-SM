import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { Backdrop, GithubIcon, LinkedinIcon } from '../art';
import { CINEMA, CONTACT_ENDPOINT, LINKS, PHONE, goTo, popIn } from '../content';
import { ChapterMark, Magnetic } from '../ui';

const EASE = [0.2, 0.7, 0.2, 1] as const;

/* ───────── Ch.6 — The Creed: giant motto fills with ink as you scroll ───────── */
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
      <ChapterMark no="VII" name="The creed" className="self-center" />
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

  // The toolkit's "Pitch it to him" fills in the subject, unless one is already written.
  useEffect(() => {
    const fill = (e: Event) => setForm((f) => ({ ...f, subject: f.subject || (e as CustomEvent<string>).detail }));
    window.addEventListener('pitch', fill);
    return () => window.removeEventListener('pitch', fill);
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
          <ChapterMark no="VIII" name="Epilogue" />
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
