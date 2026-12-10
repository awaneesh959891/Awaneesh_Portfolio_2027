import type { ThemeConfig } from "@/types/portfolio";

export function hexToRgb(hex: string): string {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return "16, 185, 129";
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r}, ${g}, ${b}`;
}

export const THEME_PRESETS: Array<{
  name: string;
  description: string;
  patch: Partial<ThemeConfig>;
}> = [
  {
    name: "Obsidian Emerald",
    description: "Deep obsidian dark with emerald & indigo luminescence",
    patch: {
      mode: "dark",
      accentPrimary: "#10b981",
      accentSecondary: "#6366f1",
      fontPairing: "editorial",
      glassStrength: "medium",
    },
  },
  {
    name: "Midnight Violet",
    description: "Editorial violet & electric cyan cyber-glass aesthetic",
    patch: {
      mode: "dark",
      accentPrimary: "#8b5cf6",
      accentSecondary: "#06b6d4",
      fontPairing: "modern",
      glassStrength: "strong",
    },
  },
  {
    name: "Amber Noir",
    description: "Warm gold & crimson highlights on architectural dark",
    patch: {
      mode: "dark",
      accentPrimary: "#f59e0b",
      accentSecondary: "#ec4899",
      fontPairing: "luxury",
      glassStrength: "medium",
    },
  },
  {
    name: "Cyber Terminal",
    description: "High-contrast cyan & neon lime technical precision",
    patch: {
      mode: "dark",
      accentPrimary: "#06b6d4",
      accentSecondary: "#22c55e",
      fontPairing: "technical",
      borderRadius: "sharp",
    },
  },
  {
    name: "Porcelain Studio",
    description: "Crisp architectural light canvas with cobalt & teal",
    patch: {
      mode: "light",
      accentPrimary: "#2563eb",
      accentSecondary: "#0d9488",
      fontPairing: "editorial",
      glassStrength: "subtle",
    },
  },
  {
    name: "Ivory Editorial",
    description: "Warm refined light theme with serif display typography",
    patch: {
      mode: "light",
      accentPrimary: "#0f766e",
      accentSecondary: "#b45309",
      fontPairing: "luxury",
      borderRadius: "balanced",
    },
  },
];

const FONT_MAP: Record<ThemeConfig["fontPairing"], { display: string; body: string }> = {
  editorial: {
    display: "'Space Grotesk', 'Inter', system-ui, sans-serif",
    body: "'Inter', system-ui, sans-serif",
  },
  modern: {
    display: "'Outfit', 'Inter', system-ui, sans-serif",
    body: "'Inter', system-ui, sans-serif",
  },
  technical: {
    display: "'JetBrains Mono', 'Space Grotesk', monospace",
    body: "'Inter', system-ui, sans-serif",
  },
  luxury: {
    display: "'Playfair Display', Georgia, serif",
    body: "'Inter', system-ui, sans-serif",
  },
};

const RADIUS_MAP: Record<ThemeConfig["borderRadius"], { card: string; button: string }> = {
  sharp: { card: "0.5rem", button: "0.375rem" },
  balanced: { card: "1.25rem", button: "0.75rem" },
  rounded: { card: "1.75rem", button: "9999px" },
};

const GLASS_BLUR_MAP: Record<ThemeConfig["glassStrength"], string> = {
  subtle: "8px",
  medium: "16px",
  strong: "26px",
};

export function applyThemeToDocument(theme: ThemeConfig, overrideMode?: "dark" | "light") {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const activeMode = overrideMode || theme.mode;

  root.classList.remove("dark", "light");
  root.classList.add(activeMode);

  const fonts = FONT_MAP[theme.fontPairing] || FONT_MAP.editorial;
  const radii = RADIUS_MAP[theme.borderRadius] || RADIUS_MAP.balanced;

  root.style.setProperty("--accent-primary", theme.accentPrimary || "#10b981");
  root.style.setProperty("--accent-secondary", theme.accentSecondary || "#6366f1");
  root.style.setProperty("--accent-primary-rgb", hexToRgb(theme.accentPrimary || "#10b981"));
  root.style.setProperty("--accent-secondary-rgb", hexToRgb(theme.accentSecondary || "#6366f1"));
  root.style.setProperty("--font-display", fonts.display);
  root.style.setProperty("--font-body", fonts.body);
  root.style.setProperty("--radius-card", radii.card);
  root.style.setProperty("--radius-btn", radii.button);
  root.style.setProperty("--glass-blur", GLASS_BLUR_MAP[theme.glassStrength] || "16px");
}
