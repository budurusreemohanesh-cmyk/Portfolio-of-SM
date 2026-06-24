export type SkillCategory = 'frontend' | 'uiux' | 'backend' | 'mobile' | 'tools' | 'languages';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  techStack: string[];
  features: string[];
  outcome: string;
  metrics: { label: string; value: string }[];
  links: { github?: string; live?: string };
  image?: string;
  category: 'frontend' | 'flutter' | 'fullstack' | 'design';
  featured: boolean;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: SkillCategory;
  icon?: string;
}

export interface Experience {
  id: string;
  role: string;
  org: string;
  period: string;
  description: string;
  tags: string[];
  type: 'work' | 'education' | 'achievement';
}

export interface Service {
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
  rating: number;
}

export interface NavItem {
  label: string;
  href: string;
}
