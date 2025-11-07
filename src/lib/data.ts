import {
  Pencil,
  Mail,
  Search,
  Bot,
  Users,
  type LucideIcon,
  Linkedin,
  Github,
  Rocket,
} from 'lucide-react';

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Applications', href: '#applications' },
  { label: 'Impact', href: '#impact' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Team', href: '#team' },
  { label: 'Join Us', href: '#join' },
];

export const aboutFeatures = [
  'AI-assisted content ideation and multi-format generation',
  'Hyper-personalized campaigns driven by predictive analytics',
  'Advanced SEO and CRM optimization with deep learning models',
  'A commitment to the ethical use of data and bias-free algorithms',
];

type Application = {
  title: string;
  icon: LucideIcon;
  description: string;
  demoType: 'content' | 'email' | 'seo' | 'crm';
};

export const applicationItems: Application[] = [
  {
    title: 'AI Content Creation',
    icon: Pencil,
    description:
      'Generate high-quality blog posts, ad copy, and social media content that resonates with your brand’s unique voice.',
    demoType: 'content',
  },
  {
    title: 'Email Intelligence',
    icon: Mail,
    description:
      'Optimize email send times, predict open rates, and personalize content for maximum engagement and conversion.',
    demoType: 'email',
  },
  {
    title: 'Predictive SEO',
    icon: Search,
    description:
      'Leverage AI to forecast keyword trends, analyze search intent, and gain a competitive edge in organic search rankings.',
    demoType: 'seo',
  },
  {
    title: 'Smart CRM Enhancement',
    icon: Bot,
    description:
      'Enrich customer profiles with AI-driven insights, predict lead scores, and automate personalized communication.',
    demoType: 'crm',
  },
];

export const impactStats = [
  { label: 'Faster Campaign Deployment & Iteration', value: '40%' },
  { label: 'Increase in Customer Engagement Rates', value: '3x' },
  { label: 'Reduction in Content Production Costs', value: '60%' },
];

export const roadmapItems = [
    { year: "2025 Q1", milestone: "Launch GenAI Marketing Framework v1.0" },
    { year: "2025 Q4", milestone: "Integrate Advanced Predictive Analytics" },
    { year: "2026 Q3", milestone: "Develop AR/VR Marketing Visualization Tools" },
    { year: "2027", milestone: "Establish a Responsible AI Governance Ecosystem" }
];

type TeamMember = {
  name: string;
  role: string;
  bio: string;
  social: {
    linkedin: string;
    email: string;
  };
};

export const teamMembers: TeamMember[] = [
  {
    name: 'Tharun Kumar H',
    role: 'Lead AI Developer',
    bio: 'Architecting scalable web systems and pioneering front-end experiences for AI-powered marketing solutions.',
    social: { linkedin: '#', email: 'tharunmohan282@gmail.com' },
  },
  {
    name: 'Rohit Surya K.S',
    role: 'AI Research Scientist',
    bio: 'Exploring the cognitive and generative frontiers of AI to unlock new possibilities in content and personalization.',
    social: { linkedin: '#', email: 'k.s.rohitsurya2005@gmail.com' },
  },
  {
    name: 'Aromal Joseph A',
    role: 'Machine Learning Engineer',
    bio: 'Building and deploying intelligent models for marketing automation, predictive engagement, and data analysis.',
    social: { linkedin: '#', email: 'arom22003.ad@rmkec.ac.in' },
  },
  {
    name: 'Shakthi Rohith',
    role: 'Data Science Specialist',
    bio: 'Transforming complex marketing data into actionable, ethical insights through advanced AI and data pipelines.',
    social: { linkedin: '#', email: 'iamshakthirohith@gmail.com' },
  },
  {
    name: 'Dr. P. Shobha Rani',
    role: 'Project Mentor & AI Ethicist',
    bio: 'Guiding the initiative on ethical AI integration, responsible innovation, and long-term research strategy.',
    social: { linkedin: '#', email: 'psr.ad@rmkec.ac.in' },
  },
];

export const footerLinks = [
  {
    platform: 'LinkedIn',
    link: '#',
    icon: Linkedin,
  },
  {
    platform: 'GitHub',
    link: '#',
    icon: Github,
  },
  {
    platform: 'Email',
    link: 'mailto:tharunmohan282@gmail.com',
    icon: Mail,
  },
];
