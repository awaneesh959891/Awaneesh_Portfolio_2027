export type SectionKey =
  | "hero"
  | "marquee"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "services"
  | "testimonials"
  | "blog"
  | "contact";

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "twitter"
  | "email"
  | "website"
  | "youtube"
  | "dribbble"
  | "instagram";

export interface ThemeConfig {
  mode: "dark" | "light";
  allowVisitorThemeToggle: boolean;
  accentPrimary: string;
  accentSecondary: string;
  fontPairing: "editorial" | "modern" | "technical" | "luxury";
  borderRadius: "sharp" | "balanced" | "rounded";
  animationIntensity: "full" | "subtle" | "minimal";
  customCursor: boolean;
  ambientGlow: boolean;
  glassStrength: "subtle" | "medium" | "strong";
}

export interface SiteConfig {
  brandName: string;
  brandHighlight: string;
  siteTitle: string;
  metaDescription: string;
  logoUrl: string;
  navCtaText: string;
  navCtaLink: string;
  footerTagline: string;
  copyrightText: string;
  showAdminLinkInFooter: boolean;
}

export interface SectionLayoutItem {
  id: SectionKey;
  label: string;
  visible: boolean;
}

export interface SectionHeadingCopy {
  eyebrow: string;
  heading: string;
  subheading: string;
}

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string;
}

export interface HeroConfig {
  availabilityText: string;
  availabilityStatus: "available" | "busy" | "open";
  greeting: string;
  name: string;
  rotatingRoles: string[];
  headline: string;
  subheadline: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  heroImageUrl: string;
  floatingBadges: string[];
  codeSnippetTitle: string;
  codeSnippetLines: string[];
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface AboutHighlight {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface AboutConfig {
  eyebrow: string;
  heading: string;
  bioParagraphs: string[];
  avatarUrl: string;
  resumeUrl: string;
  resumeButtonText: string;
  location: string;
  email: string;
  phone: string;
  yearsExperience: string;
  currentRole: string;
  highlights: AboutHighlight[];
}

export interface SkillItem {
  id: string;
  name: string;
  level: number;
  years: string;
  tag: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  featured: boolean;
  year: string;
  imageUrl: string;
  accentColor: string;
  description: string;
  challenge: string;
  solution: string;
  impact: string;
  metrics: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  achievements: string[];
  techStack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  badge: string;
  deliverables: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  avatarUrl: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  coverUrl: string;
  published: boolean;
}

export interface ContactConfig {
  eyebrow: string;
  heading: string;
  subheading: string;
  availabilityNote: string;
  responseTime: string;
  formSuccessMessage: string;
}

export interface PortfolioData {
  updatedAt: string;
  theme: ThemeConfig;
  site: SiteConfig;
  sections: SectionLayoutItem[];
  sectionCopy: {
    skills: SectionHeadingCopy;
    projects: SectionHeadingCopy;
    experience: SectionHeadingCopy;
    services: SectionHeadingCopy;
    testimonials: SectionHeadingCopy;
    blog: SectionHeadingCopy;
  };
  socials: SocialLink[];
  hero: HeroConfig;
  marqueeItems: string[];
  stats: StatItem[];
  about: AboutConfig;
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  blogPosts: BlogPostItem[];
  contact: ContactConfig;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  budget?: string;
  message: string;
  createdAt: string;
  read: boolean;
  starred: boolean;
}

export interface AnalyticsDay {
  date: string;
  views: number;
  projectClicks: number;
}

export interface AnalyticsData {
  totalViews: number;
  projectClicks: number;
  resumeDownloads: number;
  daily: AnalyticsDay[];
  topProjects: Record<string, number>;
}
