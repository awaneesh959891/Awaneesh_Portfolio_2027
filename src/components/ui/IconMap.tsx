import {
  Server,
  Sparkles,
  Cloud,
  Layout,
  Layers,
  Cpu,
  Code2,
  Database,
  Globe,
  Shield,
  Terminal,
  Zap,
  Rocket,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Youtube,
  Dribbble,
  Instagram,
  type LucideIcon,
} from "lucide-react";
import type { SocialPlatform } from "@/types/portfolio";

const ICON_REGISTRY: Record<string, LucideIcon> = {
  Server,
  Sparkles,
  Cloud,
  Layout,
  Layers,
  Cpu,
  Code2,
  Database,
  Globe,
  Shield,
  Terminal,
  Zap,
  Rocket,
};

export const ICON_CHOICES = Object.keys(ICON_REGISTRY);

export function DynamicIcon({
  name,
  className = "w-5 h-5",
}: {
  name?: string;
  className?: string;
}) {
  const Icon = (name && ICON_REGISTRY[name]) || Sparkles;
  return <Icon className={className} />;
}

const SOCIAL_ICON_MAP: Record<SocialPlatform, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  email: Mail,
  website: Globe,
  youtube: Youtube,
  dribbble: Dribbble,
  instagram: Instagram,
};

export function SocialIcon({
  platform,
  className = "w-4 h-4",
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  const Icon = SOCIAL_ICON_MAP[platform] || Globe;
  return <Icon className={className} />;
}
