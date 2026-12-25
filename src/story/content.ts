import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import posImg from '@/assets/images/pos.webp';
import lumiereImg from '@/assets/images/lumiere.webp';
import chitImg from '@/assets/images/chit_fund.webp';
import bingoImg from '@/assets/images/bingo.webp';

/** Built-in screenshots are stored as `asset:<key>` so saved edits survive rebuilds (hashed file names change). */
const ASSETS: Record<string, string> = { pos: posImg, lumiere: lumiereImg, chit: chitImg, bingo: bingoImg };
export const imageSrc = (src: string) => (src.startsWith('asset:') ? ASSETS[src.slice(6)] ?? '' : src);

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
export const RED = CORAL, CYAN = '#19c6ff', SUN = '#ffd23f', DARK = '#141210';
export const PEN = { stroke: 'var(--ink)', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const LINKS = {
  github: 'https://github.com/budurusreemohanesh-cmyk',
  linkedin: 'https://www.linkedin.com/in/budurusreemohanesh/',
};

export const CONTACT_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzPyZoW8box2lHvKozRhynchdXGaxKldb9Pc2SOOj3W-09fPmA2NKTm--UCKzkOQpCl/exec';

export const CHAPTERS = [
  { id: 'title', label: 'Prologue' },
  { id: 'blank', label: 'The Blank Screen' },
  { id: 'relics', label: 'The Relics' },
  { id: 'press', label: 'The Print Shop' },
  { id: 'journey', label: 'The Journey' },
  { id: 'toolkit', label: 'The Toolkit' },
  { id: 'hobbies', label: 'Off the Clock' },
  { id: 'motto', label: 'The Creed' },
  { id: 'contact', label: 'Epilogue' },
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
    id: 'pos',
    no: 'I',
    title: 'Event POS',
    kind: 'Flutter · Firebase',
    image: 'asset:pos',
    blurb: 'A point-of-sale that keeps a busy counter moving — even when the Wi-Fi does not.',
    problem: 'Event stalls and small shops juggled paper bills and spreadsheets with no live view of stock or sales.',
    solution: 'A cross-platform Flutter app on Firebase with real-time sync, so every device sees the same counter.',
    features: ['Inventory management', 'Real-time syncing', 'Sales reporting'],
    stack: ['Flutter', 'Dart', 'Firebase'],
    github: 'https://github.com/budurusreemohanesh-cmyk/eventpos',
  },
  {
    id: 'lumiere',
    no: 'II',
    title: 'Lumiere',
    kind: 'Flutter · Riverpod',
    image: 'asset:lumiere',
    blurb: 'A security app with a calm face — clean architecture under a quiet, glowing UI.',
    problem: 'Security tools tend to feel loud and hostile; people avoid opening them.',
    solution: 'A Flutter app with Riverpod state and GoRouter navigation, designed to feel calm and trustworthy.',
    features: ['Riverpod state management', 'Declarative GoRouter navigation', 'Polished, minimal UI'],
    stack: ['Flutter', 'Dart', 'Riverpod', 'GoRouter'],
    github: 'https://github.com/budurusreemohanesh-cmyk/Security-application-.git',
  },
  {
    id: 'bingo',
    no: 'III',
    title: 'Multiplayer Bingo',
    kind: 'Vanilla JS · Firebase',
    image: 'asset:bingo',
    blurb: 'Bingo with friends in real time — every called number lands on every board at once.',
    problem: 'Playing bingo with friends who are apart means someone reading numbers out over a call and everyone keeping up by hand.',
    solution: 'A browser game on Firebase Realtime Database that syncs every call to every player instantly — no install, just a link.',
    features: ['Real-time multiplayer', 'Live sync across every board', 'Runs in any browser'],
    stack: ['JavaScript', 'HTML', 'CSS', 'Firebase Realtime DB'],
    live: 'https://b-i-n-g-o.onrender.com/',
  },
  {
    id: 'chit',
    no: 'IV',
    title: 'Chit Fund Manager',
    kind: 'Flutter · Offline-first',
    image: 'asset:chit',
    blurb: 'Members, contributions and payouts — calculated automatically, stored privately on the device.',
    problem: 'Chit funds run on trust and notebooks; tracking is error-prone and data privacy matters.',
    solution: 'An offline-first Flutter app with local storage and automated calculations.',
    features: ['Member management', 'Offline support', 'Automated calculations'],
    stack: ['Flutter', 'Dart', 'Local Storage'],
    github: 'https://github.com/budurusreemohanesh-cmyk/Chits-Manage-',
  },
];

export type ArchiveItem = { title: string; kind: string; href?: string };
export const ARCHIVE: ArchiveItem[] = [
  { title: 'College Management System', kind: 'React · Node · MongoDB' },
  { title: 'This portfolio', kind: 'React · GSAP · Framer Motion' },
];

export type JourneyItem = { year: string; title: string; org: string; text: string; size: 'wide' | 'tall' | 'sq'; art?: 'study' | 'stage' | 'poster' | 'night' | 'ship' };
export const JOURNEY: JourneyItem[] = [
  { year: '2023', title: 'B.Tech CSE (AI/ML)', org: 'SVCE Tirupati', text: 'He enrols, opens an editor, and starts asking how things work.', size: 'wide', art: 'study' },
  { year: '2023', title: 'Event Coordinator', org: 'SVCE', text: 'Learns that shipping an event is shipping a product — deadlines, people, polish.', size: 'sq', art: 'stage' },
  { year: '2024', title: 'Design Lead', org: 'GDG On Campus', text: 'Becomes the one who decides how things look — posters, layouts, systems.', size: 'sq', art: 'poster' },
  { year: '2024', title: 'Smart India Hackathon', org: 'SIH + 1 national', text: 'Long nights, cold chai, one working demo.', size: 'sq', art: 'night' },
  { year: '2026', title: 'Developer Intern · Completed', org: 'IIT Tirupati', text: 'Finishes his internship building for the web and Flutter — screens, state, data, shipped.', size: 'wide', art: 'ship' },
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
  { art: 'ride', title: 'Riding', text: 'Two wheels, an open road and the phone on silent — where the best ideas turn up.' },
  { art: 'content', title: 'Making content', text: 'Runs content across multiple pages — planning, shooting, editing, posting. Same craft as shipping an app.' },
  { art: 'explore', title: 'Exploring places', text: 'New towns, back roads, the view from the top. Always one more turn to take.' },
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
