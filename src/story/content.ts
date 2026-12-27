import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import posImg from '@/assets/images/pos.webp';
import lumiereImg from '@/assets/images/lumiere.webp';
import asciiImg from '@/assets/images/ascii.webp';
import stashImg from '@/assets/images/stash.webp';
import bingoImg from '@/assets/images/bingo.webp';
import techsparkImg from '@/assets/images/techspark.webp';

/** Built-in screenshots are stored as `asset:<key>` so saved edits survive rebuilds (hashed file names change). */
const ASSETS: Record<string, string> = { pos: posImg, lumiere: lumiereImg, ascii: asciiImg, stash: stashImg, bingo: bingoImg, techspark: techsparkImg };
export const imageSrc = (src: string) => (src.startsWith('asset:') ? ASSETS[src.slice(6)] ?? '' : src);

/** His own photos. Drop files in src/assets/photos and they appear on the site, in name order.
    The file name is the caption ("1-tea hills, last light.webp" reads "Tea hills, last light"). No photos, no prints. */
const FILES = import.meta.glob<string>('../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, import: 'default' });
export const ROLL = Object.entries(FILES).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })).map(([path, src]) => {
  const words = path.split('/').pop()!.replace(/\.\w+$/, '').replace(/^\d+[-_ ]+/, '').replace(/[-_]+/g, ' ').trim();
  return { src, caption: words.charAt(0).toUpperCase() + words.slice(1) };
});

/** Shared smooth-scroll instance (set by StoryApp). */
export const scroller: { lenis: Lenis | null } = { lenis: null };

export function goTo(id: string) {
  // A pinned section is moved around while pinned, so aim at its pin-spacer (its real place in the page).
  const el = document.getElementById(id);
  const target = el?.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el;
  if (!target) return;
  // A number, not the element: Lenis would measure from its own remembered scroll, which can lag behind the page's.
  if (scroller.lenis) scroller.lenis.scrollTo(target.getBoundingClientRect().top + window.scrollY, { duration: 1.6 });
  else target.scrollIntoView();
}

export const INK = '#12100e';
export const PAPER = '#f1eada';
export const CORAL = '#e8322b';
/** The illustrators' kit: flat spot colours and the cream key line. */
export const RED = CORAL, CYAN = '#3fa796', SUN = '#ffd23f', DARK = '#141210';
/** The hills after dark, as seen from the window. */
export type HillInks = { far: string; mid: string; cut: string; tar: string; kerb: string };
export const NIGHT: HillInks = { far: '#1d2230', mid: '#151823', cut: '#262c3d', tar: '#25242a', kerb: '#a9a294' };
export const PEN = { stroke: 'var(--ink)', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const LINKS = {
  github: 'https://github.com/budurusreemohanesh-cmyk',
  linkedin: 'https://www.linkedin.com/in/budurusreemohanesh/',
};

export const CONTACT_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzPyZoW8box2lHvKozRhynchdXGaxKldb9Pc2SOOj3W-09fPmA2NKTm--UCKzkOQpCl/exec';

export const CHAPTERS = [
  { id: 'title', label: 'Tirupati' },
  { id: 'blank', label: 'First line' },
  { id: 'relics', label: 'Work' },
  { id: 'journey', label: 'Story' },
  { id: 'toolkit', label: 'Tools' },
  { id: 'hobbies', label: 'Off work' },
  { id: 'contact', label: 'Say hi' },
] as const;

export type Relic = {
  id: string;
  no: string;
  title: string;
  kind: string;
  image: string;
  blurb: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  github?: string;
  live?: string;
};

export const RELICS: Relic[] = [
  {
    id: 'ascii',
    no: 'I',
    title: 'ASCII Art Generator',
    kind: 'Python · React',
    image: 'asset:ascii',
    blurb: 'Turns any image into art made of letters, sets it moving, and saves it as a video, GIF, picture or text.',
    problem: 'Text art is fun to share, but turning a picture into good text, making it move and saving it somewhere useful usually takes three different tools.',
    solution: 'A FastAPI engine matches each small area of the image to a character by brightness, and a React app previews it live. Motion, wallpapers and video export run entirely in the browser.',
    features: ['Live preview of colour, characters and detail', 'Five looping motions: Wave, Shine, Rain, Zoom and Type', 'Exports PNG, SVG, TXT, MP4 and GIF', 'Live wallpapers, even from your own video', 'Private gallery with no account'],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Tailwind', 'Vite'],
    github: 'https://github.com/budurusreemohanesh-cmyk/ASCII-Art-Generator',
  },
  {
    id: 'stash',
    no: 'II',
    title: 'Stash',
    kind: 'Flutter · Supabase',
    image: 'asset:stash',
    blurb: 'Save a link from any app. Stash checks it, files it in the right place and finds it again.',
    problem: 'Reels, recipes, tutorials and places get saved in ten different apps, then never seen again.',
    solution: 'A team project: a Flutter app that takes links from the share menu, removes duplicates, adds titles and tags, and files them by topic. It works offline, syncs through Supabase, and its assistant answers simple requests on the phone.',
    features: ['Files links by topic, and into YouTube and Reels', 'Finds the places in a reel and puts them on a map', 'Plans a day from saved places, with meals nearby', 'Nearby alerts, off until you turn them on', 'Fingerprint, face or PIN lock'],
    stack: ['Flutter', 'Dart', 'Riverpod', 'Supabase', 'Hive'],
    github: 'https://github.com/gnanaofficial/Stash/tree/mohanesh',
  },
  {
    id: 'techspark',
    no: 'III',
    title: 'TechSpark 2026',
    kind: 'React · FastAPI',
    image: 'asset:techspark',
    blurb: "The website for my college's tech fest. Pick an event, pay, and get a QR pass for the gate.",
    problem: 'Signing up for a fest used to mean forms, spreadsheets and cash, and nobody could say how many seats were left.',
    solution: 'Three of us built it for the Student Activity Council at SVCE Tirupati, and I was the frontend developer. A React site takes a student from picking an event to paying online. A FastAPI backend holds the seat for 15 minutes, so two people can never pay for the last one. The fest was on 15 and 16 October 2026.',
    features: ['Live seat count on every event', 'Your seat is held while you pay', 'Sign in with a code sent by email', 'QR pass sent to your inbox', 'Admin dashboard for events, fees and sign-ups'],
    stack: ['React', 'TypeScript', 'FastAPI', 'Firebase', 'Tailwind', 'GSAP', 'Python', 'Razorpay'],
  },
  {
    id: 'pos',
    no: 'IV',
    title: 'Event POS',
    kind: 'React · TypeScript',
    image: 'asset:pos',
    blurb: 'Keeps a busy food stall moving, even when the Wi-Fi drops.',
    problem: 'Event stalls and small shops juggled paper bills and spreadsheets with no live view of stock or sales.',
    solution: 'A web app that runs on any phone or tablet, with no special hardware. It takes cash or a UPI QR, writes every order to a Google Sheet, and keeps the order on the device if the network drops.',
    features: ['Menu and item management', 'Cash or UPI QR payments', 'Orders saved to a Google Sheet', 'Orders kept on the device when the network drops', 'Sales dashboard for the admin'],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Zustand'],
    github: 'https://github.com/budurusreemohanesh-cmyk/eventpos',
  },
  {
    id: 'lumiere',
    no: 'V',
    title: 'Lumiere',
    kind: 'Flutter · Riverpod',
    image: 'asset:lumiere',
    blurb: 'Checks people in at the gate. Quiet to look at, quick to use.',
    problem: 'Security tools tend to feel loud and hostile; people avoid opening them.',
    solution: 'A Flutter app with Riverpod state and GoRouter navigation, designed to feel calm and trustworthy.',
    features: ['Riverpod state management', 'Declarative GoRouter navigation', 'Polished, minimal UI'],
    stack: ['Flutter', 'Dart', 'Riverpod', 'GoRouter'],
  },
  {
    id: 'bingo',
    no: 'VI',
    title: 'Multiplayer Bingo',
    kind: 'JavaScript · Socket.IO',
    image: 'asset:bingo',
    blurb: 'Bingo with a friend who is far away. Call a number and it lands on both boards at once.',
    problem: 'Playing bingo with a friend who is somewhere else means reading numbers out over a call and keeping up by hand.',
    solution: 'A browser game with a small Node.js server. One player opens a room and shares the code, the other joins, and Socket.IO carries every call to both sides as it happens. No install, just a link.',
    features: ['Two players, matched by a room code', 'Set up your own board', 'Every call reaches both boards live', 'See how close your friend is', 'Runs in any browser'],
    stack: ['JavaScript', 'Node.js', 'Express', 'Socket.IO'],
    github: 'https://github.com/budurusreemohanesh-cmyk/B.I.N.G.O',
    live: 'https://b-i-n-g-o.onrender.com/',
  },
];

export type ArchiveItem = { title: string; kind: string; href?: string };
export const ARCHIVE: ArchiveItem[] = [
  { title: 'College Management System', kind: 'React · Node · MongoDB' },
  { title: 'This portfolio', kind: 'React · GSAP · Framer Motion' },
];

export type JourneyItem = { year: string; title: string; org: string; text: string; size: 'wide' | 'tall' | 'sq'; art?: 'study' | 'stage' | 'poster' | 'night' | 'ship' };
export const JOURNEY: JourneyItem[] = [
  { year: '2023', title: 'B.Tech CSE (AI/ML)', org: 'SVCE Tirupati', text: 'I joined for AI and ML, opened an editor, and kept asking why.', size: 'wide', art: 'study' },
  { year: '2023', title: 'Event Coordinator', org: 'SVCE', text: 'Deadlines, people, last-minute fixes. An event is a lot like an app.', size: 'sq', art: 'stage' },
  { year: '2024', title: 'Design Lead', org: 'GDG On Campus', text: 'Posters, layouts, systems. I got to decide how things looked.', size: 'sq', art: 'poster' },
  { year: '2024', title: 'Smart India Hackathon', org: 'SIH + 1 national', text: 'Long nights, cold chai, and one demo that worked.', size: 'sq', art: 'night' },
  { year: '2026', title: 'Developer Intern · Completed', org: 'IIT Tirupati', text: 'Screens, state, data. Web and Flutter work, finished and shipped.', size: 'wide', art: 'ship' },
];

export type ToolGroup = { title: string; items: string[] };
export const TOOLKIT: ToolGroup[] = [
  { title: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Framer Motion', 'GSAP'] },
  { title: 'Mobile', items: ['Flutter', 'Dart', 'Riverpod', 'Firebase'] },
  { title: 'Design', items: ['Figma', 'Design Systems', 'Prototyping', 'Wireframing'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'Supabase'] },
  { title: 'AI / ML', items: ['Python', 'Neural Networks', 'Computer Vision'] },
];

export type Hobby = { art: 'ride' | 'content' | 'explore'; title: string; text: string };
export const HOBBIES: Hobby[] = [
  { art: 'ride', title: 'Riding', text: 'My Triumph, an open road, phone on silent. That is where my ideas turn up.' },
  { art: 'content', title: 'Making content', text: 'I run a few pages. Plan it, shoot it, edit it, post it, do it again.' },
  { art: 'explore', title: 'Exploring places', text: 'New towns, back roads, the view from the top. There is always one more turn.' },
];

export const MARQUEE = ['React', 'Flutter', 'TypeScript', 'Figma', 'Firebase', 'Python', 'Node.js', 'GSAP', 'Dart', 'Supabase'];

/** Full cinematic (pinned, scrubbed) motion only on larger screens without reduced motion. */
export const CINEMA = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
export const PHONE = '(max-width: 767px) and (prefers-reduced-motion: no-preference)';

/** Phone reveal: elements jolt in comic-style (skew + overshoot) as they scroll into view. Call inside gsap.matchMedia. */
export function popIn(els: ArrayLike<Element>, from: gsap.TweenVars = {}) {
  const list = Array.from(els);
  if (!list.length) return;
  gsap.set(list, { opacity: 0 }); // not autoAlpha: hidden elements would be skipped by the Tab key
  ScrollTrigger.batch(list, {
    start: 'top 88%', end: 'max', once: true,
    onEnter: (batch) => gsap.fromTo(batch,
      { opacity: 0, y: 70, skewX: -12, scale: 0.9, ...from },
      { opacity: 1, x: 0, y: 0, skewX: 0, scale: 1, rotate: 0, duration: 0.75, ease: 'back.out(1.8)', stagger: 0.12, overwrite: true }),
  });
}
