import { ArrowUp, ArrowDown, Eye, EyeOff, Sparkles } from "lucide-react";
import type { PortfolioData, ThemeConfig } from "@/types/portfolio";
import { THEME_PRESETS } from "@/lib/theme";
import { Field, SectionCard, ToggleSwitch } from "@/components/admin/AdminFields";

export function ThemeLayoutTab({
  data,
  onChange,
}: {
  data: PortfolioData;
  onChange: (next: PortfolioData) => void;
}) {
  const { theme, sections } = data;

  const updateTheme = (patch: Partial<ThemeConfig>) => {
    onChange({ ...data, theme: { ...theme, ...patch } });
  };

  const moveSection = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    onChange({ ...data, sections: next });
  };

  return (
    <div className="space-y-6">
      {/* One-Click Theme Presets */}
      <SectionCard
        title="One-Click Visual Presets"
        description="Instantly transform the entire website's palette, typography, and atmosphere—or fine-tune every detail below."
      >
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {THEME_PRESETS.map((preset) => {
            const isSelected =
              theme.accentPrimary.toLowerCase() ===
                preset.patch.accentPrimary?.toLowerCase() &&
              theme.mode === preset.patch.mode;
            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => updateTheme(preset.patch)}
                className="text-left p-4 rounded-xl border transition-all cursor-pointer"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: isSelected
                    ? "var(--accent-primary)"
                    : "var(--border-subtle)",
                  boxShadow: isSelected
                    ? "0 0 0 2px rgba(var(--accent-primary-rgb), 0.25)"
                    : "none",
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-5 h-5 rounded-full border border-white/20"
                      style={{ background: preset.patch.accentPrimary }}
                    />
                    <span
                      className="w-5 h-5 rounded-full border border-white/20"
                      style={{ background: preset.patch.accentSecondary }}
                    />
                  </div>
                  <span
                    className="text-[10px] font-mono-code uppercase px-2 py-0.5 rounded-full border"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-muted)",
                    }}
                  >
                    {preset.patch.mode}
                  </span>
                </div>
                <p className="font-display font-bold text-sm">{preset.name}</p>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>
      </SectionCard>

      {/* Colors, Mode & Typography */}
      <div className="grid lg:grid-cols-2 gap-6">
        <SectionCard
          title="Brand Colors & Appearance"
          description="Live-linked to CSS variables across gradients, glows, buttons, and accents."
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Primary Accent Color">
              <div className="flex items-center gap-2.5">
                <input
                  type="color"
                  value={theme.accentPrimary}
                  onChange={(e) => updateTheme({ accentPrimary: e.target.value })}
                  className="w-11 h-10 rounded-lg border cursor-pointer bg-transparent"
                  style={{ borderColor: "var(--border-subtle)" }}
                />
                <input
                  type="text"
                  value={theme.accentPrimary}
                  onChange={(e) => updateTheme({ accentPrimary: e.target.value })}
                  className="admin-input font-mono-code"
                />
              </div>
            </Field>
            <Field label="Secondary Accent Color">
              <div className="flex items-center gap-2.5">
                <input
                  type="color"
                  value={theme.accentSecondary}
                  onChange={(e) => updateTheme({ accentSecondary: e.target.value })}
                  className="w-11 h-10 rounded-lg border cursor-pointer bg-transparent"
                  style={{ borderColor: "var(--border-subtle)" }}
                />
                <input
                  type="text"
                  value={theme.accentSecondary}
                  onChange={(e) => updateTheme({ accentSecondary: e.target.value })}
                  className="admin-input font-mono-code"
                />
              </div>
            </Field>
          </div>

          <div
            className="h-10 rounded-xl flex items-center justify-center text-xs font-semibold text-white gap-1.5"
            style={{
              background: `linear-gradient(135deg, ${theme.accentPrimary}, ${theme.accentSecondary})`,
            }}
          >
            <Sparkles className="w-3.5 h-3.5" /> Live Accent Gradient Preview
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-1">
            <Field label="Default Color Mode">
              <select
                value={theme.mode}
                onChange={(e) =>
                  updateTheme({ mode: e.target.value as "dark" | "light" })
                }
                className="admin-input"
              >
                <option value="dark">Obsidian Dark</option>
                <option value="light">Architectural Light</option>
              </select>
            </Field>

            <Field label="Typography Pairing">
              <select
                value={theme.fontPairing}
                onChange={(e) =>
                  updateTheme({
                    fontPairing: e.target.value as ThemeConfig["fontPairing"],
                  })
                }
                className="admin-input"
              >
                <option value="editorial">Editorial (Space Grotesk + Inter)</option>
                <option value="modern">Modern Studio (Outfit + Inter)</option>
                <option value="technical">Technical (JetBrains Mono + Inter)</option>
                <option value="luxury">Luxury Serif (Playfair Display + Inter)</option>
              </select>
            </Field>

            <Field label="Corner Radius Style">
              <select
                value={theme.borderRadius}
                onChange={(e) =>
                  updateTheme({
                    borderRadius: e.target.value as ThemeConfig["borderRadius"],
                  })
                }
                className="admin-input"
              >
                <option value="sharp">Sharp Architectural</option>
                <option value="balanced">Balanced Modern</option>
                <option value="rounded">Soft Pill / Rounded</option>
              </select>
            </Field>

            <Field label="Glassmorphism Blur Strength">
              <select
                value={theme.glassStrength}
                onChange={(e) =>
                  updateTheme({
                    glassStrength: e.target.value as ThemeConfig["glassStrength"],
                  })
                }
                className="admin-input"
              >
                <option value="subtle">Subtle (8px)</option>
                <option value="medium">Balanced (16px)</option>
                <option value="strong">Deep Frosted (26px)</option>
              </select>
            </Field>
          </div>
        </SectionCard>

        <SectionCard
          title="Motion & Interactive Effects"
          description="Control Framer Motion choreography, cursor spotlight, and background aurora."
        >
          <Field label="Animation Intensity">
            <select
              value={theme.animationIntensity}
              onChange={(e) =>
                updateTheme({
                  animationIntensity: e.target.value as ThemeConfig["animationIntensity"],
                })
              }
              className="admin-input"
            >
              <option value="full">Full Choreography (3D Tilt, Springs & Parallax)</option>
              <option value="subtle">Subtle (Clean Fades, No 3D Tilt)</option>
              <option value="minimal">Minimal / Reduced Motion</option>
            </select>
          </Field>

          <div
            className="divide-y pt-2"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <ToggleSwitch
              checked={theme.allowVisitorThemeToggle}
              onChange={(val) => updateTheme({ allowVisitorThemeToggle: val })}
              label="Allow Visitors to Toggle Dark / Light Mode"
              description="Shows a sun/moon toggle button in the top navigation bar."
            />
            <ToggleSwitch
              checked={theme.customCursor}
              onChange={(val) => updateTheme({ customCursor: val })}
              label="Custom Magnetic Spotlight Cursor"
              description="Interactive spring ring cursor on desktop devices."
            />
            <ToggleSwitch
              checked={theme.ambientGlow}
              onChange={(val) => updateTheme({ ambientGlow: val })}
              label="Ambient Aurora Orbs & Dot Grid"
              description="Soft floating background gradients matching your accent palette."
            />
          </div>
        </SectionCard>
      </div>

      {/* Section Visibility & Ordering */}
      <SectionCard
        title="Page Sections: Visibility, Labels & Order"
        description="Toggle any section on/off, rename its navigation label, or drag its vertical order up and down."
      >
        <div className="space-y-2.5">
          {sections.map((sec, idx) => (
            <div
              key={sec.id}
              className="p-3.5 rounded-xl border flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                opacity: sec.visible ? 1 : 0.58,
              }}
            >
              <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                <span
                  className="text-xs font-mono-code w-6 text-center"
                  style={{ color: "var(--text-muted)" }}
                >
                  {idx + 1}
                </span>
                <input
                  type="text"
                  value={sec.label}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...sec, label: e.target.value };
                    onChange({ ...data, sections: next });
                  }}
                  className="admin-input max-w-xs"
                />
                <span
                  className="text-[11px] font-mono-code px-2 py-0.5 rounded-md hidden md:inline-block"
                  style={{
                    background: "var(--bg-glass)",
                    color: "var(--text-muted)",
                  }}
                >
                  #{sec.id}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const next = [...sections];
                    next[idx] = { ...sec, visible: !sec.visible };
                    onChange({ ...data, sections: next });
                  }}
                  className="px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    borderColor: sec.visible
                      ? "rgba(var(--accent-primary-rgb), 0.45)"
                      : "var(--border-subtle)",
                    color: sec.visible
                      ? "var(--accent-primary)"
                      : "var(--text-muted)",
                  }}
                >
                  {sec.visible ? (
                    <>
                      <Eye className="w-3.5 h-3.5" /> Visible
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3.5 h-3.5" /> Hidden
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveSection(idx, -1)}
                  aria-label="Move up"
                  className="w-8 h-8 rounded-lg border flex items-center justify-center disabled:opacity-30 cursor-pointer"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === sections.length - 1}
                  onClick={() => moveSection(idx, 1)}
                  aria-label="Move down"
                  className="w-8 h-8 rounded-lg border flex items-center justify-center disabled:opacity-30 cursor-pointer"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
