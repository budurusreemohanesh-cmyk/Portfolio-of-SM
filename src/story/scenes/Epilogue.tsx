import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { GithubIcon, LinkedinIcon } from '../art';
import { NightRoad } from './NightRoad';
import { CONTACT_ENDPOINT, LINKS, goTo } from '../content';
import { ChapterMark, Magnetic } from '../ui';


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
    if ((e.currentTarget as HTMLFormElement).website.value) { toast.success('Got it. I’ll write back soon.'); setForm(EMPTY); return; }
    setSending(true);
    try {
      await fetch(CONTACT_ENDPOINT, {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(form).toString(),
      });
      toast.success('Got it. I’ll write back soon.');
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
    <section id="contact" className="isolate relative overflow-hidden bg-[#0a0d17] text-[var(--ink)]">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 pt-32 pb-20 md:grid-cols-[1.15fr_1fr] md:px-10 md:pt-44">
        <div>
          <ChapterMark km={6} name="SAY HI" />
          <h2 className="f-serif mt-6 text-[clamp(3.4rem,8.5vw,8.5rem)] leading-[0.88]">Got something<br />to build?</h2>
          <p className="f-hand mt-6 max-w-md text-xl leading-snug opacity-90">Tell me what it is, even if it's half an idea. I read every message myself.</p>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-2 t-label text-[var(--sun)]">
              Open to full-time roles, internships and freelance
            </span>
            <span className="t-label opacity-70">It's {time} in Tirupati</span>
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

      <NightRoad />
      <footer className="bg-[#0a0b10] px-5 pb-7 pt-6 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 t-label opacity-70">
          <span>© {new Date().getFullYear()} Buduru Sree Mohanesh. Made in Tirupati.</span>
          <button className="link-u" onClick={() => goTo('title')}>Ride back to the top</button>
        </div>
      </footer>
    </section>
  );
}

function clock() {
  return new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).format(new Date()) + ' IST';
}
