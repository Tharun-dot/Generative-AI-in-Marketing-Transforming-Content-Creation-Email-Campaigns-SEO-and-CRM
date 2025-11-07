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
  'AI-assisted content generation with brand tone preservation',
  'Hyper-personalized campaigns and predictive insights',
  'SEO and CRM optimization powered by deep learning',
  'Ethical use of data and bias-free personalization',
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
      'Automated blog posts, ad copy, and visuals generated with precision and creativity using transformer models.',
    demoType: 'content',
  },
  {
    title: 'Email Intelligence',
    icon: Mail,
    description:
      'Predict engagement, create adaptive emails, and optimize send time with behavior-based segmentation.',
    demoType: 'email',
  },
  {
    title: 'SEO Optimization',
    icon: Search,
    description:
      'AI-driven keyword prediction, semantic indexing, and competitive ranking insights for top-tier search visibility.',
    demoType: 'seo',
  },
  {
    title: 'Smart CRM',
    icon: Bot,
    description:
      'Predictive lead scoring, virtual agents, and AI insights that transform customer relationships.',
    demoType: 'crm',
  },
];

export const impactStats = [
  { label: 'Faster Campaign Deployment', value: '40%' },
  { label: 'Increase in Engagement', value: '3x' },
  { label: 'Cost Reduction', value: '60%' },
];

export const roadmapItems = [
    { year: "2025", milestone: "Launch the GenAI Marketing Framework" },
    { year: "2026", milestone: "Integrate AR/VR Marketing Visualization Tools" },
    { year: "2027", milestone: "Release GenAI Content Suite for Businesses" },
    { year: "2028", milestone: "Build Responsible AI Governance Ecosystem" }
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
    role: 'AI Developer',
    bio: 'Designing scalable web systems and front-end experiences for AI-powered marketing.',
    social: { linkedin: '#', email: 'tharunmohan282@gmail.com' },
  },
  {
    name: 'Rohit Surya K.S',
    role: 'AI Researcher',
    bio: 'Exploring the cognitive and generative aspects of AI for content and personalization.',
    social: { linkedin: '#', email: 'k.s.rohitsurya2005@gmail.com' },
  },
  {
    name: 'Aromal Joseph A',
    role: 'AI Engineer',
    bio: 'Building intelligent models for marketing automation and predictive engagement.',
    social: { linkedin: '#', email: 'arom22003.ad@rmkec.ac.in' },
  },
  {
    name: 'Shakthi Rohith',
    role: 'Data Science Specialist',
    bio: 'Transforming marketing data into actionable, ethical insights using AI pipelines.',
    social: { linkedin: '#', email: 'iamshakthirohith@gmail.com' },
  },
  {
    name: 'Dr. P. Shobha Rani',
    role: 'Project Mentor',
    bio: 'Guiding the project on ethical AI integration and long-term research scalability.',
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
