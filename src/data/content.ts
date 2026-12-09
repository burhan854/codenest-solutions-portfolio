import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  Building2,
  Globe,
  LayoutTemplate,
  Lightbulb,
  PenTool,
  Rocket,
  Code2,
  FlaskConical,
  Search,
  ShieldCheck,
  Gauge,
  Smartphone,
  Zap,
} from "lucide-react";

/* ---------- Imagery (Pexels, free to use) ---------- */
const photo = (id: number, w = 1200, h = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=${h}&w=${w}`;

export const images = {
  hero: photo(34212896, 1400, 1000),
  about: photo(6804068, 1200, 1000),
  process: photo(1181310, 1400, 900),
  contact: photo(4238498, 1200, 900),
};

/* ---------- Navigation ---------- */
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Technologies", href: "#technologies" },
  { label: "Contact", href: "#contact" },
];

/* ---------- Social ---------- */
export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "GitHub", href: "https://github.com/" },
  { label: "X", href: "https://x.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
];

/* ---------- Services ---------- */
export type Service = {
  title: string;
  description: string;
  points: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Business Website Development",
    description:
      "Fast, responsive websites that present your business clearly and turn first-time visitors into enquiries and customers.",
    points: ["Conversion-focused layouts", "Mobile-first responsive design", "Search engine friendly structure"],
    icon: Globe,
  },
  {
    title: "Corporate Websites",
    description:
      "Polished, credible online headquarters for established organizations that need a professional image across every device.",
    points: ["Brand-aligned visual identity", "Leadership and capability pages", "Secure, scalable architecture"],
    icon: Building2,
  },
  {
    title: "Company Websites",
    description:
      "Clear, well-organized company profiles that tell your story, showcase your team and make it easy to get in touch.",
    points: ["About, team and mission pages", "News and announcements", "Careers and contact integration"],
    icon: LayoutTemplate,
  },
  {
    title: "Custom Business Websites",
    description:
      "Tailor-made web solutions built around your workflows, including client portals, booking systems and internal tools.",
    points: ["Custom features and integrations", "Dashboards and admin panels", "Built to grow with your business"],
    icon: Blocks,
  },
];

/* ---------- Portfolio (demo projects) ---------- */
export type Project = {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  tags: string[];
  features: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    id: "zbda-cloths",
    title: "ZBDA CLOTHS",
    category: "E-Commerce",
    tagline: "Fashion E-Commerce Concept",
    description:
      "A concept online store for a contemporary fashion label. The design focuses on editorial product presentation, effortless category browsing and a streamlined path from discovery to checkout.",
    image: photo(8387807, 1200, 900),
    tags: ["Online Store", "Product Filters", "Mobile Shopping"],
    features: [
      "Editorial collection and lookbook pages",
      "Size, colour and price filtering",
      "Streamlined one-page checkout concept",
      "Wishlist and saved-items experience",
    ],
    stack: ["React", "Tailwind CSS", "Node.js"],
  },
  {
    id: "premium-watch-store",
    title: "Premium Watch Store",
    category: "Luxury Retail",
    tagline: "Luxury Website Concept",
    description:
      "A cinematic concept for a luxury timepiece boutique. Dark, minimal layouts and large product imagery let each watch speak for itself, supported by detailed specifications and a refined buying journey.",
    image: photo(3829441, 1200, 900),
    tags: ["Luxury Brand", "Product Showcase", "Dark UI"],
    features: [
      "Full-bleed product storytelling",
      "Detailed specification panels",
      "Collection browsing by movement and style",
      "Private appointment and enquiry flow",
    ],
    stack: ["React", "TypeScript", "Vite"],
  },
  {
    id: "corporate-business",
    title: "Corporate Business Website",
    category: "Corporate",
    tagline: "Corporate Business Website — Demo Project",
    description:
      "A clean and authoritative website for a professional services company. It presents the organization's capabilities, leadership, case studies and clear pathways for prospective clients.",
    image: photo(34817443, 1200, 900),
    tags: ["Corporate", "Company Profile", "Lead Generation"],
    features: [
      "Services and capabilities overview",
      "Leadership and team introduction pages",
      "Case study and insights section",
      "Structured enquiry forms by service",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "digital-services",
    title: "Digital Services Website",
    category: "Digital Agency",
    tagline: "Digital Services Website — Demo Project",
    description:
      "A service-led website for a digital agency. Interactive service pages, a transparent process timeline and focused calls to action help visitors understand the offering and get in touch quickly.",
    image: photo(12969403, 1200, 900),
    tags: ["Digital Agency", "Service Pages", "Analytics Ready"],
    features: [
      "Service packages with clear scope",
      "Animated process and timeline",
      "Performance dashboards and reporting pages",
      "Multi-step lead capture funnel",
    ],
    stack: ["React", "Tailwind CSS", "Framer Motion"],
  },
];

/* ---------- Process ---------- */
export type ProcessStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const processSteps: ProcessStep[] = [
  {
    title: "Planning",
    description:
      "We learn your goals, audience and competitors, then define scope, sitemap and success metrics before any design begins.",
    icon: Lightbulb,
  },
  {
    title: "Design",
    description:
      "Our designers craft wireframes and high-fidelity interfaces that reflect your brand and guide visitors toward action.",
    icon: PenTool,
  },
  {
    title: "Development",
    description:
      "We build clean, maintainable code with modern frameworks, accessible markup and performance in mind from day one.",
    icon: Code2,
  },
  {
    title: "Testing",
    description:
      "Every page is checked across browsers, devices and screen sizes, with speed, accessibility and SEO audits before launch.",
    icon: FlaskConical,
  },
  {
    title: "Launch",
    description:
      "We deploy your website, verify everything in production and hand over documentation so your team can move forward confidently.",
    icon: Rocket,
  },
];

/* ---------- Technologies ---------- */
export type Technology = {
  name: string;
  short: string;
  description: string;
  color: string;
};

export const technologies: Technology[] = [
  { name: "HTML5", short: "HTML", description: "Semantic, accessible structure", color: "#f97316" },
  { name: "CSS3", short: "CSS", description: "Modern layouts and animations", color: "#38bdf8" },
  { name: "JavaScript", short: "JS", description: "Interactive, dynamic behavior", color: "#facc15" },
  { name: "React", short: "⚛", description: "Component-based user interfaces", color: "#61dafb" },
  { name: "TypeScript", short: "TS", description: "Type-safe, scalable code", color: "#3b82f6" },
  { name: "Tailwind CSS", short: "TW", description: "Utility-first, consistent design", color: "#22d3ee" },
  { name: "Vite", short: "V", description: "Lightning-fast build tooling", color: "#a78bfa" },
  { name: "Node.js", short: "N", description: "Scalable server-side runtime", color: "#84cc16" },
];

export const technologyHighlights = [
  { label: "Responsive by default", icon: Smartphone },
  { label: "Performance optimized", icon: Gauge },
  { label: "SEO-ready structure", icon: Search },
  { label: "Secure foundations", icon: ShieldCheck },
  { label: "Fast delivery", icon: Zap },
];

/* ---------- Contact form options ---------- */
export const projectTypes = [
  "Business Website",
  "Corporate Website",
  "Company Website",
  "Custom Business Website",
  "Not sure yet",
];
