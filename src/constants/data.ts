import { Project, Skill, Experience, Service, NavItem } from '../types/portfolio';

export const PROJECTS: Project[] = [
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    tagline: 'Personal portfolio',
    description: 'A production-grade personal portfolio website with smooth animations and 3D elements.',
    problem: 'Need a performant, visually appealing portfolio.',
    solution: 'Built with React 19, Vite, Tailwind CSS, and Framer Motion.',
    techStack: ['React 19', 'TypeScript', 'Framer Motion', 'Vite', 'Tailwind CSS'],
    features: ['Smooth scrolling', '3D elements', 'Responsive design'],
    outcome: 'A modern, fast, and accessible portfolio.',
    metrics: [{ label: 'Performance', value: '100' }],
    links: { github: 'https://github.com/sm/portfolio' },
    category: 'frontend',
    featured: true
  },
  {
    id: 'cms',
    title: 'College Management System',
    tagline: 'Full stack system for college management',
    description: 'A comprehensive system to manage college resources, students, and staff.',
    problem: 'Inefficient manual management of college data.',
    solution: 'Developed a full stack application to automate and streamline processes.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: ['Student portal', 'Admin dashboard', 'Attendance tracking'],
    outcome: 'Improved efficiency and data accuracy.',
    metrics: [{ label: 'Users', value: '1000+' }],
    links: {},
    category: 'fullstack',
    featured: true
  },
  {
    id: 'pos',
    title: 'POS System',
    tagline: 'Point of sale application',
    description: 'A cross-platform POS system for retail stores.',
    problem: 'Lack of a unified mobile POS solution.',
    solution: 'Built a cross-platform app using Flutter and Firebase.',
    techStack: ['Flutter', 'Firebase'],
    features: ['Inventory management', 'Real-time syncing', 'Sales reporting'],
    outcome: 'Streamlined retail operations.',
    metrics: [{ label: 'Downloads', value: '500+' }],
    links: {},
    category: 'flutter',
    featured: false
  },
  {
    id: 'chitfund',
    title: 'Chit Fund Management System',
    tagline: 'Management system for chit funds',
    description: 'A robust mobile application for managing chit fund operations, members, and contributions with secure local storage.',
    problem: 'Complex financial tracking and data privacy concerns for chit funds.',
    solution: 'Implemented a secure and responsive mobile app using Flutter and Local Storage.',
    techStack: ['Flutter', 'Dart', 'Local Storage'],
    features: ['Member management', 'Offline support', 'Automated calculations'],
    outcome: 'Simplified financial management with guaranteed data privacy.',
    metrics: [{ label: 'Transactions', value: '10000+' }],
    links: {},
    image: '/images/chitfund.jpg',
    category: 'flutter',
    featured: false
  }
];

export const SKILLS: Skill[] = [
  { name: 'React', level: 90, category: 'frontend' },
  { name: 'TypeScript', level: 88, category: 'frontend' },
  { name: 'Vite', level: 85, category: 'frontend' },
  { name: 'Tailwind CSS', level: 90, category: 'frontend' },
  { name: 'HTML', level: 95, category: 'frontend' },
  { name: 'CSS', level: 92, category: 'frontend' },
  { name: 'Figma', level: 88, category: 'uiux' },
  { name: 'Wireframing', level: 85, category: 'uiux' },
  { name: 'Prototyping', level: 80, category: 'uiux' },
  { name: 'Design Systems', level: 82, category: 'uiux' },
  { name: 'Flutter', level: 80, category: 'mobile' },
  { name: 'Dart', level: 78, category: 'mobile' },
  { name: 'Firebase', level: 75, category: 'mobile' },
  { name: 'Node.js', level: 72, category: 'backend' },
  { name: 'Express', level: 70, category: 'backend' },
  { name: 'MongoDB', level: 68, category: 'backend' },
  { name: 'Supabase', level: 70, category: 'backend' },
  { name: 'Git', level: 90, category: 'tools' },
  { name: 'VS Code', level: 95, category: 'tools' },
  { name: 'Framer', level: 78, category: 'tools' },
  { name: 'Stitch AI', level: 80, category: 'tools' },
  { name: 'TypeScript', level: 88, category: 'languages' },
  { name: 'Python', level: 72, category: 'languages' },
  { name: 'Dart', level: 78, category: 'languages' },
  { name: 'Java', level: 65, category: 'languages' }
];

export const EXPERIENCE: Experience[] = [
  {
    id: 'gdg',
    role: 'Design Lead',
    org: 'GDG On Campus SVCE',
    period: '2024–Present',
    description: 'Leading design initiatives and organizing community events.',
    tags: ['Leadership', 'Design', 'Community'],
    type: 'work'
  },
  {
    id: 'svce-event',
    role: 'Event Coordinator',
    org: 'SVCE',
    period: '2023–Present',
    description: 'Coordinating various college technical and cultural events.',
    tags: ['Event Management', 'Coordination'],
    type: 'work'
  },
  {
    id: 'hackathon',
    role: 'Hackathon Participant',
    org: 'SIH + 1 other',
    period: '2024',
    description: 'Participated in Smart India Hackathon and another national level hackathon.',
    tags: ['Hackathon', 'Problem Solving', 'Teamwork'],
    type: 'achievement'
  },
  {
    id: 'education',
    role: 'B.Tech CSE (AI/ML)',
    org: 'SVCE Tirupati',
    period: '2023–2027',
    description: 'Pursuing undergraduate degree in Computer Science with a specialization in AI and ML.',
    tags: ['Education', 'AI/ML', 'Computer Science'],
    type: 'education'
  }
];

export const SERVICES: Service[] = [
  {
    icon: 'Palette',
    title: 'UI Design',
    description: 'Creating visually stunning and user-friendly interfaces.',
    tags: ['Figma', 'Visuals', 'Web']
  },
  {
    icon: 'UserFocus',
    title: 'UX Design',
    description: 'Designing seamless user experiences based on research.',
    tags: ['Research', 'Wireframing', 'Prototyping']
  },
  {
    icon: 'Code',
    title: 'Frontend Development',
    description: 'Building responsive and performant web applications.',
    tags: ['React', 'TypeScript', 'Tailwind']
  },
  {
    icon: 'Smartphone',
    title: 'Flutter Apps',
    description: 'Developing cross-platform mobile applications.',
    tags: ['Flutter', 'Dart', 'Mobile']
  },
  {
    icon: 'Layers',
    title: 'Design Systems',
    description: 'Creating scalable and consistent design systems.',
    tags: ['Components', 'Tokens', 'Guidelines']
  },
  {
    icon: 'Zap',
    title: 'Prototyping',
    description: 'Building interactive prototypes for user testing.',
    tags: ['Framer', 'Interactions', 'Testing']
  }
];

export const TECH_MARQUEE = [
  'React', 'Flutter', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Supabase', 'Node.js', 'MongoDB', 'Figma', 
  'Framer Motion', 'Python', 'Git', 'Vite', 'Dart'
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' }
];

export const STATS = [
  { label: 'Years Learning', value: '3+' },
  { label: 'Projects', value: '10+' },
  { label: 'Hackathons', value: '2' },
  { label: 'Leadership Role', value: '1' }
];
