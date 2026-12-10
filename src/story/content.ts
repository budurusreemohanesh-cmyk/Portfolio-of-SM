import Lenis from 'lenis';
import posImg from '@/assets/images/pos.png';
import lumiereImg from '@/assets/images/lumiere.png';
import chitImg from '@/assets/images/chit_fund.png';

/** Shared smooth-scroll instance (set by StoryApp). */
export const scroller: { lenis: Lenis | null } = { lenis: null };

export function goTo(id: string) {
  scroller.lenis?.scrollTo(`#${id}`, { duration: 1.6 });
}

export const INK = '#12100e';
export const PAPER = '#f1eada';
export const CORAL = '#ff6b6b';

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
  { id: 'build', label: 'Hold to Build' },
  { id: 'journey', label: 'The Journey' },
  { id: 'toolkit', label: 'The Toolkit' },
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
    image: posImg,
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
    image: lumiereImg,
    blurb: 'A security app with a calm face — clean architecture under a quiet, glowing UI.',
    problem: 'Security tools tend to feel loud and hostile; people avoid opening them.',
    solution: 'A Flutter app with Riverpod state and GoRouter navigation, designed to feel calm and trustworthy.',
    features: ['Riverpod state management', 'Declarative GoRouter navigation', 'Polished, minimal UI'],
    stack: ['Flutter', 'Dart', 'Riverpod', 'GoRouter'],
    github: 'https://github.com/budurusreemohanesh-cmyk/Security-application-.git',
  },
  {
    id: 'chit',
    no: 'III',
    title: 'Chit Fund Manager',
    kind: 'Flutter · Offline-first',
    image: chitImg,
    blurb: 'Members, contributions and payouts — calculated automatically, stored privately on the device.',
    problem: 'Chit funds run on trust and notebooks; tracking is error-prone and data privacy matters.',
    solution: 'An offline-first Flutter app with local storage and automated calculations.',
    features: ['Member management', 'Offline support', 'Automated calculations'],
    stack: ['Flutter', 'Dart', 'Local Storage'],
    github: 'https://github.com/budurusreemohanesh-cmyk/Chits-Manage-',
  },
];

export const ARCHIVE = [
  { title: 'Multiplayer Bingo', kind: 'Vanilla JS · Firebase RTDB', href: 'https://b-i-n-g-o.onrender.com/' },
  { title: 'College Management System', kind: 'React · Node · MongoDB' },
  { title: 'This portfolio', kind: 'React · GSAP · Framer Motion' },
];

export const JOURNEY = [
  { year: '2023', title: 'B.Tech CSE (AI/ML)', org: 'SVCE Tirupati', text: 'He enrols, opens an editor, and starts asking how things work.', size: 'wide' },
  { year: '2023', title: 'Event Coordinator', org: 'SVCE', text: 'Learns that shipping an event is shipping a product — deadlines, people, polish.', size: 'tall' },
  { year: '2024', title: 'Design Lead', org: 'GDG On Campus', text: 'Becomes the one who decides how things look — posters, layouts, systems.', size: 'sq' },
  { year: '2024', title: 'Smart India Hackathon', org: 'SIH + 1 national', text: 'Long nights, cold chai, one working demo.', size: 'sq' },
  { year: 'Now', title: 'Intern', org: 'IIT Tirupati', text: 'Neural networks and computer vision — the code starts to see.', size: 'wide' },
] as const;

export const TOOLKIT = [
  { title: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Framer Motion', 'GSAP'], span: 'lg' },
  { title: 'Mobile', items: ['Flutter', 'Dart', 'Riverpod', 'Firebase'], span: 'md' },
  { title: 'Design', items: ['Figma', 'Design Systems', 'Prototyping', 'Wireframing'], span: 'md' },
  { title: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'Supabase'], span: 'sm' },
  { title: 'AI / ML', items: ['Python', 'Neural Networks', 'Computer Vision'], span: 'sm' },
] as const;

export const MARQUEE = ['React', 'Flutter', 'TypeScript', 'Figma', 'Firebase', 'Python', 'Node.js', 'GSAP', 'Dart', 'Supabase'];

/** Full cinematic (pinned, scrubbed) motion only on larger screens without reduced motion. */
export const CINEMA = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
