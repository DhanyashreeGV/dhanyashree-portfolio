export interface Internship {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
  image?: string;
  features?: string[];
}

export interface Skill {
  name: string;
  category: 'Languages' | 'AI & ML' | 'Web' | 'Tools' | 'Cloud';
}

export interface Achievement {
  title: string;
  organization: string;
  date?: string;
  description?: string;
}
