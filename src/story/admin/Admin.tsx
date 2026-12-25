import { useEffect, useRef, useState, type ReactNode } from 'react';
import QRCode from 'qrcode';
import toast, { Toaster } from 'react-hot-toast';
import { imageSrc, type ArchiveItem, type Hobby, type JourneyItem, type Relic, type ToolGroup } from '../content';
import { DEFAULTS, useContent, type Content } from '../store';
import { generateBase32Secret, generateOtpAuthUri, verifyTOTP } from './totp';
import { hashPassword, newSalt, session, useAuth } from './auth';
import '../story.css';

const input = 'w-full border-2 border-[var(--ink)] bg-[#181614] px-3 py-2 text-[var(--ink)] outline-none focus:border-[var(--sun)]';
const btn = 'sv-btn border-2 border-[var(--ink)] px-4 py-2 t-label hover:bg-[var(--ink)] hover:text-[#12100e] transition-colors';
const primary = 'sv-btn border-2 border-[#12100e] bg-[var(--sun)] px-5 py-2.5 t-label text-[#12100e]';

export default function Admin() {
  const hasLogin = useAuth((s) => !!s.hash);
  const [authed, setAuthed] = useState(() => hasLogin && session.get());
  return (
    <div className="story min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#181614', color: '#f1eada', border: '2px solid #e8322b', borderRadius: 0 } }} />
      {authed ? <Dashboard onLogout={() => { session.end(); setAuthed(false); }} /> : <Login onDone={() => { session.start(); setAuthed(true); }} />}
    </div>
  );
}

/* ───────── Login: first visit sets password + authenticator; after that, password then 6-digit code ───────── */
function Login({ onDone }: { onDone: () => void }) {
  const auth = useAuth();
  const setup = !auth.hash;
  const [step, setStep] = useState<'password' | 'code'>('password');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [code, setCode] = useState('');
  const [secret] = useState(generateBase32Secret);
  const [qr, setQr] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (setup && step === 'code') QRCode.toDataURL(generateOtpAuthUri('Admin', 'Sree Mohanesh Portfolio', secret), { margin: 1, width: 220 }).then(setQr);
  }, [setup, step, secret]);

  const submitPassword = async () => {
    if (setup) {
      if (pw.length < 8) return setError('Use at least 8 characters.');
      if (pw !== pw2) return setError("The passwords don't match.");
    } else if ((await hashPassword(pw, auth.salt)) !== auth.hash) {
      return setError('Wrong password.');
    }
    setError(''); setStep('code');
  };

  const submitCode = async () => {
    if (!(await verifyTOTP(code, setup ? secret : auth.totpSecret))) return setError("That code didn't match. Check your authenticator app and try again.");
    if (setup) { const salt = newSalt(); auth.save({ salt, hash: await hashPassword(pw, salt), totpSecret: secret }); }
    onDone();
  };

  return (
    <div className="grid min-h-screen place-items-center p-5">
      <form className="panel w-full max-w-md space-y-5 bg-[#141210] p-7" onSubmit={(e) => { e.preventDefault(); if (step === 'password') submitPassword(); else submitCode(); }}>
        <div>
          <span className="t-label text-[var(--coral)]">Admin</span>
          <h1 className="f-serif font-black uppercase text-4xl leading-none mt-2">{setup ? 'Set up your lock' : 'Sign in'}</h1>
        </div>

        {step === 'password' ? (
          <>
            <p className="text-sm opacity-80">{setup ? 'Choose a password for this admin. Only a hash of it is saved, in this browser.' : 'Enter your admin password.'}</p>
            <input className={input} type="password" autoFocus autoComplete={setup ? 'new-password' : 'current-password'} placeholder="Password" value={pw} onChange={(e) => { setPw(e.target.value); setError(''); }} />
            {setup && <input className={input} type="password" autoComplete="new-password" placeholder="Repeat password" value={pw2} onChange={(e) => { setPw2(e.target.value); setError(''); }} />}
          </>
        ) : (
          <>
            {setup && (
              <div className="space-y-3">
                <p className="text-sm opacity-80">Scan this with Google Authenticator, Microsoft Authenticator, 1Password or Authy, then type the 6-digit code it shows.</p>
                {qr && <img src={qr} alt="Authenticator QR code" className="mx-auto border-4 border-[var(--sun)]" width={220} height={220} />}
                <p className="text-xs opacity-70 break-all">Can't scan? Enter this key: <b className="font-mono">{secret}</b></p>
              </div>
            )}
            {!setup && <p className="text-sm opacity-80">Enter the 6-digit code from your authenticator app.</p>}
            <input className={`${input} font-mono text-2xl tracking-[0.4em] text-center`} inputMode="numeric" autoComplete="one-time-code" maxLength={6} autoFocus placeholder="000000" value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, '')); setError(''); }} />
          </>
        )}

        {error && <p role="alert" className="text-sm text-[var(--coral)]">{error}</p>}
        <div className="flex items-center justify-between gap-3">
          <a href="#" className="t-label opacity-70 hover:opacity-100">← Back to site</a>
          <button className={primary} type="submit">{step === 'password' ? 'Continue' : setup ? 'Finish setup' : 'Sign in'}</button>
        </div>
        {!setup && <p className="text-xs opacity-50">Lost your authenticator? Clearing this site's data in the browser resets the lock, and your saved edits too, so export them first if you can.</p>}
      </form>
    </div>
  );
}

/* ───────── Dashboard ───────── */
type Field<T> = { key: keyof T & string; label: string; type?: 'text' | 'textarea' | 'list' | 'image' | 'select'; options?: [string, string][] };
const TABS = ['Projects', 'Archive', 'Journey', 'Toolkit', 'Hobbies', 'Marquee'] as const;

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const c = useContent();
  const clearAuth = useAuth((s) => s.clear);
  const [tab, setTab] = useState<(typeof TABS)[number]>('Projects');
  const fileRef = useRef<HTMLInputElement>(null);

  const exportJson = () => {
    const data: Content = { relics: c.relics, archive: c.archive, journey: c.journey, toolkit: c.toolkit, hobbies: c.hobbies, marquee: c.marquee };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    a.download = 'portfolio-content.json';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importJson = async (file: File) => {
    try {
      const data = JSON.parse(await file.text()) as Partial<Content>;
      const keys = (Object.keys(DEFAULTS) as (keyof Content)[]).filter((k) => Array.isArray(data[k]));
      if (!keys.length) throw new Error();
      c.load(Object.fromEntries(keys.map((k) => [k, data[k]])));
      toast.success(`Imported ${keys.join(', ')}`);
    } catch {
      toast.error("That file isn't a portfolio export.");
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 md:px-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--ink)] pb-6">
        <div>
          <span className="t-label text-[var(--coral)]">Admin</span>
          <h1 className="f-serif font-black uppercase text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.85] mt-2">Edit the<br />story.</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href="#" className={btn}>View site</a>
          <button className={btn} onClick={exportJson}>Export</button>
          <button className={btn} onClick={() => fileRef.current?.click()}>Import</button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) importJson(f); e.target.value = ''; }} />
          <button className={btn} onClick={onLogout}>Log out</button>
        </div>
      </header>

      <p className="caption mt-6 !max-w-none">Edits save in this browser and show on the site here straight away. To put them live for everyone, <b>Export</b> the file and update <b>content.ts</b>, then redeploy.</p>

      <nav className="mt-8 flex flex-wrap gap-2" aria-label="Sections">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t}
            className={`border-2 px-4 py-2 t-label ${tab === t ? 'border-[#12100e] bg-[var(--coral)] text-[#12100e]' : 'border-[var(--ink)] hover:bg-[#181614]'}`}>{t}</button>
        ))}
      </nav>

      <div className="mt-6">
        {tab === 'Projects' && (
          <ListEditor<Relic> items={c.relics} onChange={(v) => c.set('relics', v)} title={(r) => `${r.no} · ${r.title}`}
            blank={() => ({ id: `p${Date.now()}`, no: '', title: 'New project', kind: '', image: '', blurb: '', problem: '', solution: '', features: [], stack: [], github: '', live: '' })}
            fields={[
              { key: 'title', label: 'Title' }, { key: 'no', label: 'Number (I, II, III…)' }, { key: 'kind', label: 'Tagline (e.g. Flutter · Firebase)' },
              { key: 'image', label: 'Screenshot', type: 'image' }, { key: 'blurb', label: 'One-line pitch', type: 'textarea' },
              { key: 'problem', label: 'Problem', type: 'textarea' }, { key: 'solution', label: 'Solution', type: 'textarea' },
              { key: 'features', label: 'Features (comma-separated)', type: 'list' }, { key: 'stack', label: 'Stack (comma-separated)', type: 'list' },
              { key: 'github', label: 'GitHub link' }, { key: 'live', label: 'Live link' },
            ]} />
        )}
        {tab === 'Archive' && (
          <ListEditor<ArchiveItem> items={c.archive} onChange={(v) => c.set('archive', v)} title={(a) => a.title}
            blank={() => ({ title: 'New entry', kind: '', href: '' })}
            fields={[{ key: 'title', label: 'Title' }, { key: 'kind', label: 'Stack' }, { key: 'href', label: 'Link (optional)' }]} />
        )}
        {tab === 'Journey' && (
          <ListEditor<JourneyItem> items={c.journey} onChange={(v) => c.set('journey', v)} title={(j) => `${j.year} · ${j.title}`}
            blank={() => ({ year: String(new Date().getFullYear()), title: 'New milestone', org: '', text: '', size: 'sq', art: 'poster' })}
            fields={[{ key: 'year', label: 'Year' }, { key: 'title', label: 'Title' }, { key: 'org', label: 'Organisation' }, { key: 'text', label: 'Caption', type: 'textarea' }, { key: 'size', label: 'Panel size', type: 'select', options: [['sq', 'Square'], ['wide', 'Wide'], ['tall', 'Tall']] }, { key: 'art', label: 'Drawing', type: 'select', options: [['study', 'Gears and a question'], ['stage', 'Stage and crowd'], ['poster', 'Poster'], ['night', 'Clock, chai and laptop'], ['ship', 'Checklist and rocket']] }]} />
        )}
        {tab === 'Toolkit' && (
          <ListEditor<ToolGroup> items={c.toolkit} onChange={(v) => c.set('toolkit', v)} title={(t) => t.title}
            blank={() => ({ title: 'New group', items: [] })}
            fields={[{ key: 'title', label: 'Group' }, { key: 'items', label: 'Skills (comma-separated)', type: 'list' }]} />
        )}
        {tab === 'Hobbies' && (
          <ListEditor<Hobby> items={c.hobbies} onChange={(v) => c.set('hobbies', v)} title={(h) => h.title}
            blank={() => ({ art: 'explore', title: 'New hobby', text: '' })}
            fields={[{ key: 'title', label: 'Title' }, { key: 'art', label: 'Illustration', type: 'select', options: [['ride', 'Bike on the road'], ['content', 'Phone, pages and ring light'], ['explore', 'Mountains, road and map pin']] }, { key: 'text', label: 'Caption', type: 'textarea' }]} />
        )}
        {tab === 'Marquee' && (
          <Card title="Scrolling skills banner">
            <Label text="Words (comma-separated)"><ListInput value={c.marquee} onChange={(v) => c.set('marquee', v)} /></Label>
          </Card>
        )}
      </div>

      <footer className="mt-14 flex flex-wrap gap-3 border-t-2 border-[var(--ink)] pt-6">
        <button className={btn} onClick={() => { if (confirm('Put every section back to the original content? Your edits in this browser will be lost.')) { c.reset(); toast.success('Content reset'); } }}>Reset content</button>
        <button className={btn} onClick={() => { if (confirm('Remove the password and authenticator? You will set new ones next time you open the admin.')) { clearAuth(); onLogout(); } }}>Reset login</button>
      </footer>
    </div>
  );
}

/* ───────── Generic list editor: one card per item, move / delete / add ───────── */
function ListEditor<T extends object>({ items, onChange, fields, blank, title }: {
  items: T[]; onChange: (v: T[]) => void; fields: Field<T>[]; blank: () => T; title: (item: T) => string;
}) {
  const update = (i: number, patch: Partial<T>) => onChange(items.map((it, k) => (k === i ? { ...it, ...patch } : it)));
  const move = (i: number, d: number) => { const n = [...items]; [n[i], n[i + d]] = [n[i + d], n[i]]; onChange(n); };
  return (
    <div className="space-y-5">
      {items.map((item, i) => (
        <Card key={i} title={title(item) || 'Untitled'} actions={
          <>
            <button className={btn} disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">↑</button>
            <button className={btn} disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Move down">↓</button>
            <button className={`${btn} hover:!bg-[var(--coral)]`} onClick={() => confirm(`Delete "${title(item)}"?`) && onChange(items.filter((_, k) => k !== i))}>Delete</button>
          </>
        }>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {fields.map((f) => {
              const value = (item as Record<string, unknown>)[f.key];
              const set = (v: unknown) => update(i, { [f.key]: v } as Partial<T>);
              const wide = f.type === 'textarea' || f.type === 'image' || f.type === 'list';
              return (
                <div key={f.key} className={wide ? 'md:col-span-2' : ''}>
                  <Label text={f.label}>
                    {f.type === 'textarea' ? <textarea className={`${input} min-h-[90px]`} value={String(value ?? '')} onChange={(e) => set(e.target.value)} />
                      : f.type === 'list' ? <ListInput value={(value as string[]) ?? []} onChange={set} />
                      : f.type === 'image' ? <ImageInput value={String(value ?? '')} onChange={set} />
                      : f.type === 'select' ? (
                        <select className={input} value={String(value)} onChange={(e) => set(e.target.value)}>
                          {f.options!.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                        </select>
                      ) : <input className={input} value={String(value ?? '')} onChange={(e) => set(e.target.value)} />}
                  </Label>
                </div>
              );
            })}
          </div>
        </Card>
      ))}
      <button className={primary} onClick={() => onChange([...items, blank()])}>+ Add</button>
    </div>
  );
}

function Card({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className="border-2 border-[var(--ink)] bg-[#141210] p-5 shadow-[-4px_-3px_0_var(--cyan),5px_5px_0_var(--coral)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="f-serif font-black text-2xl">{title}</h2>
        {actions && <div className="flex gap-2">{actions}</div>}
      </div>
      {children}
    </section>
  );
}

function Label({ text, children }: { text: string; children: ReactNode }) {
  return <label className="block"><span className="t-label mb-1.5 block opacity-70">{text}</span>{children}</label>;
}

/** Comma-separated list; keeps the raw text while typing so a trailing comma isn't eaten. */
function ListInput({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const [text, setText] = useState(value.join(', '));
  return <input className={input} value={text} onChange={(e) => { setText(e.target.value); onChange(e.target.value.split(',').map((s) => s.trim()).filter(Boolean)); }} />;
}

/** URL or upload. Uploads are shrunk to ≤1400px JPEG so they fit in browser storage. */
function ImageInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const upload = async (file: File) => {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1400 / bmp.width);
    const canvas = Object.assign(document.createElement('canvas'), { width: Math.round(bmp.width * scale), height: Math.round(bmp.height * scale) });
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    onChange(canvas.toDataURL('image/jpeg', 0.82));
  };
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      {value && <img src={imageSrc(value)} alt="" className="h-24 w-36 shrink-0 border-2 border-[var(--ink)] object-cover object-top" />}
      <div className="min-w-0 flex-1 space-y-2">
        <input className={input} value={/^(data|asset):/.test(value) ? '' : value} onChange={(e) => onChange(e.target.value)}
          placeholder={value.startsWith('data:') ? 'Uploaded image (paste a link to replace)' : value.startsWith('asset:') ? 'Built-in screenshot (paste a link to replace)' : 'https://… or upload'} />
        <input type="file" accept="image/*" className="w-full text-sm file:mr-3 file:border-2 file:border-[var(--ink)] file:bg-transparent file:px-3 file:py-1.5 file:text-[var(--ink)]" onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f).catch(() => toast.error("Couldn't read that image.")); }} />
      </div>
    </div>
  );
}
