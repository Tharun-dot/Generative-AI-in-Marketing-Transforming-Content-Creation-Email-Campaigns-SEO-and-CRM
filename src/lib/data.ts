import {
  Bot,
  Mail,
  Search,
  Users,
  type LucideIcon,
  Linkedin,
  Github,
} from 'lucide-react';
import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Applications', href: '#applications' },
  { label: 'Impact', href: '#impact' },
  { label: 'Join Us', href: '#join' },
];

export const aboutFeatures = [
  'Data-driven creativity powered by AI models',
  'Hyper-personalized customer engagement',
  'Ethical and transparent AI decision-making',
  'Seamless content generation and optimization',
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
    icon: Bot,
    description:
      'Generate blog posts, ad copies, and creative visuals that align perfectly with brand tone using GPT-powered tools.',
    demoType: 'content',
  },
  {
    title: 'Intelligent Email Marketing',
    icon: Mail,
    description:
      'Predict engagement, optimize send times, and craft emails that feel written by humans but optimized by AI.',
    demoType: 'email',
  },
  {
    title: 'SEO + Predictive Search',
    icon: Search,
    description:
      'AI analyzes billions of search patterns to optimize ranking strategies and predict high-performing keywords.',
    demoType: 'seo',
  },
  {
    title: 'CRM Automation',
    icon: Users,
    description:
      'AI-powered customer insights, lead scoring, and chatbots create deeper, more meaningful relationships.',
    demoType: 'crm',
  },
];

export const impactStats = [
  { label: 'Faster Campaign Creation', value: '40%' },
  { label: 'Improved Engagement', value: '3x' },
  { label: 'Reduction in Manual Workload', value: '60%' },
];

export const futureContent = [
  'Predictive personalization that adapts in real time.',
  'Conversational AI for immersive customer journeys.',
  'AR + VR integrations in next-gen marketing campaigns.',
  'AI ethics, governance, and transparency as core values.',
];

type TeamMember = {
  name: string;
  role: string;
  image: ImagePlaceholder;
  email: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: 'Tharun Kumar H',
    role: 'AI Developer',
    image: PlaceHolderImages.find((img) => img.id === 'person-4')!,
    email: 'tharunmohan282@gmail.com',
  },
  {
    name: 'Rohit Surya K.S',
    role: 'AI Researcher',
    image: PlaceHolderImages.find((img) => img.id === 'person-1')!,
    email: 'k.s.rohitsurya2005@gmail.com',
  },
  {
    name: 'Aromal Joseph A',
    role: 'AI Engineer',
    image: PlaceHolderImages.find((img) => img.id === 'person-2')!,
    email: 'arom22003.ad@rmkec.ac.in',
  },
  {
    name: 'Shakthi Rohith',
    role: 'Data Science Specialist',
    image: PlaceHolderImages.find((img) => img.id === 'person-3')!,
    email: 'iamshakthirohith@gmail.com',
  },
  {
    name: 'Dr. P. Shobha Rani',
    role: 'Project Mentor',
    image: PlaceHolderImages.find((img) => img.id === 'person-5')!,
    email: 'psr.ad@rmkec.ac.in',
  },
];

export const footerLinks = [
  {
    platform: 'LinkedIn',
    link: 'https://www.linkedin.com',
    icon: Linkedin,
  },
  {
    platform: 'GitHub',
    link: 'https://github.com',
    icon: Github,
  },
  {
    platform: 'Email',
    link: 'mailto:tharunmohan282@gmail.com',
    icon: Mail,
  },
];
