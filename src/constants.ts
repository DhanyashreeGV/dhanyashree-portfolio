import { Project, Skill, Achievement, Internship } from './types';

export const INTERNSHIPS: Internship[] = [
  {
    company: 'Neuricorn Syndicate',
    role: 'Intern',
    period: 'Nov 2024 - Jan 2025',
    location: 'Bengaluru, Karnataka',
    description: [
      'Developed interactive and dynamic web-based login pages using HTML, CSS and JavaScript focusing on user experience and form validation.',
      'Created data visualizations and dashboards using Power BI to track key performance indicators (KPIs) and provide actionable business insights.'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'punara-vistara',
    title: 'Punara Vistara',
    description: 'AI-driven cultural heritage preservation system using generative inpainting and CV to reconstruct damaged monuments and translate inscriptions.',
    github: 'https://github.com/DhanyashreeGV/Punara-Vistara-AI-Driven-Cultural-Heritage-Preservation-',
    tech: ['Generative Inpainting', 'Computer Vision', 'NLP', 'Python'],
    features: [
      'AI restoration system for damaged monuments',
      'Automated translation of ancient inscriptions',
      'End-to-end image processing pipeline'
    ]
  },
  {
    id: 'taxobloom',
    title: 'TaxoBloom',
    description: 'CNN-based deep learning system to identify flower species from images and provide botanical taxonomy.',
    tech: ['CNN', 'Deep Learning', 'PyTorch', 'Python'],
    github: 'https://github.com/DhanyashreeGV/TaxoBloom---ML-Based-Flower-Classification-and-Taxonomy',
    features: [
      'High-precision botanical identification',
      'Optimized model inference for rapid response',
      'Seamless user experience'
    ]
  },
  {
    id: 'fake-news',
    title: 'Fake News Detection',
    description: 'ML models to classify news as "True" or "Fake" with high accuracy using NLP preprocessing.',
    tech: ['NLP', 'Scikit-learn', 'Python', 'Pandas'],
    github: 'https://github.com/DhanyashreeGV/Fake-News-Detection',
    features: [
      '92% accuracy for true news',
      '90% accuracy for fake news',
      'Robust NLP preprocessing'
    ]
  }
];

export const SKILLS: Skill[] = [
  { name: 'TensorFlow', category: 'AI & ML' },
  { name: 'Keras', category: 'AI & ML' },
  { name: 'PyTorch', category: 'AI & ML' },
  { name: 'Scikit-learn', category: 'AI & ML' },
  { name: 'Deep Learning', category: 'AI & ML' },
  { name: 'NLP', category: 'AI & ML' },
  { name: 'Computer Vision', category: 'AI & ML' },
  { name: 'Prompt Engineering', category: 'AI & ML' },
  { name: 'RAG', category: 'AI & ML' },
  { name: 'GenAI', category: 'AI & ML' },
  { name: 'Python', category: 'Languages' },
  { name: 'C', category: 'Languages' },
  { name: 'HTML', category: 'Languages' },
  { name: 'CSS', category: 'Languages' },
  { name: 'JavaScript', category: 'Languages' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Oracle Cloud Infrastructure', category: 'Cloud' },
  { name: 'Git', category: 'Tools' },
  { name: 'GitHub', category: 'Tools' },
  { name: 'VS Code', category: 'Tools' },
  { name: 'Jupyter', category: 'Tools' },
  { name: 'Power BI', category: 'Tools' },
  { name: 'MongoDB', category: 'Tools' },
  { name: 'MySQL', category: 'Tools' },
  { name: 'DBMS', category: 'Tools' },
  { name: 'OOP', category: 'Tools' },
  { name: 'DSA', category: 'Tools' },
  { name: 'OS', category: 'Tools' },
  { name: 'CN', category: 'Tools' },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'OCI AI Foundation Associate',
    organization: 'Oracle',
    description: 'Professional certification in AI foundations.'
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    organization: 'Infosys Springboard',
    description: 'Cloud computing fundamentals certification.'
  },
  {
    title: 'Smart India Hackathon (SIH) 2025',
    organization: 'Ministry of Education',
    description: 'Developed an AI-based UFDR Analysis Tool for Smart Automation.'
  },
  {
    title: 'Anveshan 2025 Hackathon',
    organization: 'IEEE',
    description: 'Contributed to DigiAware, a collaborative digital knowledge-sharing platform.'
  },
  {
    title: 'Treasurer-ExCom Member',
    organization: 'AMCEC IEEE Student Branch (2025-27)',
    description: 'Managed chapter finances and coordinated technical events.'
  },
  {
    title: 'Mentee',
    organization: 'Infosys Springboard Pragati',
    description: 'Path to Future Cohort 6.'
  },
  {
    title: 'Mentee',
    organization: 'Mentor Together',
    description: 'Professional development and career guidance.'
  },
  {
  title: 'Learner',
  organization: 'AWS Skill Builder',
  description: 'Completed cloud learning modules and hands-on training in AWS services, cloud fundamentals and deployment concepts.'
}
];
