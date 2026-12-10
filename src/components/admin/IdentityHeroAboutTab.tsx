import { Plus, Trash2 } from "lucide-react";
import type { PortfolioData, SocialPlatform } from "@/types/portfolio";
import {
  Field,
  FileUploadInput,
  SectionCard,
  StringListEditor,
  ToggleSwitch,
} from "@/components/admin/AdminFields";
import { ICON_CHOICES } from "@/components/ui/IconMap";

const SOCIAL_PLATFORMS: SocialPlatform[] = [
  "github",
  "linkedin",
  "twitter",
  "email",
  "website",
  "youtube",
  "dribbble",
  "instagram",
];

export function SiteIdentityTab({
  data,
  onChange,
}: {
  data: PortfolioData;
  onChange: (next: PortfolioData) => void;
}) {
  const { site, socials } = data;
  const updateSite = (patch: Partial<typeof site>) =>
    onChange({ ...data, site: { ...site, ...patch } });

  return (
    <div className="space-y-6">
      <SectionCard
        title="Brand Identity, Navbar & SEO"
        description="Controls your logo, site browser title, meta description, navbar CTA, and footer."
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Brand Name">
            <input
              type="text"
              value={site.brandName}
              onChange={(e) => updateSite({ brandName: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Brand Highlight Suffix (e.g. .dev)">
            <input
              type="text"
              value={site.brandHighlight}
              onChange={(e) => updateSite({ brandHighlight: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Browser Page Title">
            <input
              type="text"
              value={site.siteTitle}
              onChange={(e) => updateSite({ siteTitle: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Navbar CTA Button Label">
            <input
              type="text"
              value={site.navCtaText}
              onChange={(e) => updateSite({ navCtaText: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Navbar CTA Link (e.g. #contact or URL)">
            <input
              type="text"
              value={site.navCtaLink}
              onChange={(e) => updateSite({ navCtaLink: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Footer Copyright Text">
            <input
              type="text"
              value={site.copyrightText}
              onChange={(e) => updateSite({ copyrightText: e.target.value })}
              className="admin-input"
            />
          </Field>
        </div>

        <FileUploadInput
          label="Custom Brand Logo (optional)"
          value={site.logoUrl}
          onChange={(url) => updateSite({ logoUrl: url })}
        />

        <Field label="SEO Meta Description">
          <textarea
            rows={2}
            value={site.metaDescription}
            onChange={(e) => updateSite({ metaDescription: e.target.value })}
            className="admin-input"
          />
        </Field>

        <Field label="Footer Tagline">
          <textarea
            rows={2}
            value={site.footerTagline}
            onChange={(e) => updateSite({ footerTagline: e.target.value })}
            className="admin-input"
          />
        </Field>

        <ToggleSwitch
          checked={site.showAdminLinkInFooter}
          onChange={(val) => updateSite({ showAdminLinkInFooter: val })}
          label="Show Admin Studio Link in Footer"
          description="You can always reach /admin directly even if hidden from the footer."
        />
      </SectionCard>

      <SectionCard
        title="Social Profiles & Contact Links"
        description="Displayed in your Hero section, Contact card, and Footer."
        action={
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                socials: [
                  ...socials,
                  {
                    id: `soc-${Date.now()}`,
                    platform: "github",
                    label: "GitHub",
                    url: "https://github.com",
                  },
                ],
              })
            }
            className="theme-btn-primary px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Social Link
          </button>
        }
      >
        <div className="space-y-3">
          {socials.map((soc, idx) => (
            <div
              key={soc.id}
              className="p-3.5 rounded-xl border grid sm:grid-cols-12 gap-3 items-center"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="sm:col-span-3">
                <select
                  value={soc.platform}
                  onChange={(e) => {
                    const next = [...socials];
                    next[idx] = { ...soc, platform: e.target.value as SocialPlatform };
                    onChange({ ...data, socials: next });
                  }}
                  className="admin-input"
                >
                  {SOCIAL_PLATFORMS.map((p) => (
                    <option key={p} value={p}>
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-3">
                <input
                  type="text"
                  value={soc.label}
                  onChange={(e) => {
                    const next = [...socials];
                    next[idx] = { ...soc, label: e.target.value };
                    onChange({ ...data, socials: next });
                  }}
                  placeholder="Label"
                  className="admin-input"
                />
              </div>
              <div className="sm:col-span-5">
                <input
                  type="text"
                  value={soc.url}
                  onChange={(e) => {
                    const next = [...socials];
                    next[idx] = { ...soc, url: e.target.value };
                    onChange({ ...data, socials: next });
                  }}
                  placeholder="https://... or mailto:..."
                  className="admin-input"
                />
              </div>
              <div className="sm:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      socials: socials.filter((s) => s.id !== soc.id),
                    })
                  }
                  className="w-9 h-9 rounded-lg border flex items-center justify-center text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function HeroAboutTab({
  data,
  onChange,
}: {
  data: PortfolioData;
  onChange: (next: PortfolioData) => void;
}) {
  const { hero, about, stats, marqueeItems } = data;
  const updateHero = (patch: Partial<typeof hero>) =>
    onChange({ ...data, hero: { ...hero, ...patch } });
  const updateAbout = (patch: Partial<typeof about>) =>
    onChange({ ...data, about: { ...about, ...patch } });

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <SectionCard
        title="Hero Section & Showcase Card"
        description="First impression headlines, rotating typewriter titles, CTAs, portrait or live code card."
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Your Name">
            <input
              type="text"
              value={hero.name}
              onChange={(e) => updateHero({ name: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Greeting Prefix">
            <input
              type="text"
              value={hero.greeting}
              onChange={(e) => updateHero({ greeting: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Availability Badge Text">
            <input
              type="text"
              value={hero.availabilityText}
              onChange={(e) => updateHero({ availabilityText: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Availability Pulse Status">
            <select
              value={hero.availabilityStatus}
              onChange={(e) =>
                updateHero({
                  availabilityStatus: e.target.value as typeof hero.availabilityStatus,
                })
              }
              className="admin-input"
            >
              <option value="available">Available (Emerald Pulse)</option>
              <option value="open">Open to Offers (Sky Pulse)</option>
              <option value="busy">Selective / Booked (Amber Pulse)</option>
            </select>
          </Field>
        </div>

        <Field label="Display Headline">
          <input
            type="text"
            value={hero.headline}
            onChange={(e) => updateHero({ headline: e.target.value })}
            className="admin-input"
          />
        </Field>

        <Field label="Subheadline">
          <textarea
            rows={3}
            value={hero.subheadline}
            onChange={(e) => updateHero({ subheadline: e.target.value })}
            className="admin-input"
          />
        </Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Primary CTA Text">
            <input
              type="text"
              value={hero.primaryCtaText}
              onChange={(e) => updateHero({ primaryCtaText: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Primary CTA Link">
            <input
              type="text"
              value={hero.primaryCtaLink}
              onChange={(e) => updateHero({ primaryCtaLink: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Secondary CTA Text">
            <input
              type="text"
              value={hero.secondaryCtaText}
              onChange={(e) => updateHero({ secondaryCtaText: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Secondary CTA Link">
            <input
              type="text"
              value={hero.secondaryCtaLink}
              onChange={(e) => updateHero({ secondaryCtaLink: e.target.value })}
              className="admin-input"
            />
          </Field>
        </div>

        <Field label="Rotating Typewriter Roles">
          <StringListEditor
            items={hero.rotatingRoles}
            onChange={(rotatingRoles) => updateHero({ rotatingRoles })}
            placeholder="e.g. Full-Stack Architect"
            addLabel="Add Role"
          />
        </Field>

        <Field label="Floating Tech Badges">
          <StringListEditor
            items={hero.floatingBadges}
            onChange={(floatingBadges) => updateHero({ floatingBadges })}
            placeholder="e.g. .NET 9 & C#"
            addLabel="Add Badge"
          />
        </Field>

        <FileUploadInput
          label="Hero Portrait Image (Optional)"
          hint="If uploaded, replaces the code card on the right side of the Hero."
          value={hero.heroImageUrl}
          onChange={(heroImageUrl) => updateHero({ heroImageUrl })}
        />

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Interactive Code Card Filename">
            <input
              type="text"
              value={hero.codeSnippetTitle}
              onChange={(e) => updateHero({ codeSnippetTitle: e.target.value })}
              className="admin-input font-mono-code"
            />
          </Field>
        </div>

        <Field label="Interactive Code Card Lines (shown when no hero portrait is set)">
          <textarea
            rows={7}
            value={(hero.codeSnippetLines || []).join("\n")}
            onChange={(e) =>
              updateHero({ codeSnippetLines: e.target.value.split("\n") })
            }
            className="admin-input font-mono-code text-xs"
          />
        </Field>
      </SectionCard>

      {/* Marquee & Stats */}
      <SectionCard
        title="Tech Ribbon Marquee & Animated Stats"
        description="Scrolling technology ticker and animated number counters."
      >
        <Field label="Scrolling Marquee Items">
          <StringListEditor
            items={marqueeItems}
            onChange={(next) => onChange({ ...data, marqueeItems: next })}
            placeholder="e.g. Kubernetes"
            addLabel="Add Tech"
          />
        </Field>

        <div className="pt-2 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
              Animated KPI Counters
            </span>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  stats: [
                    ...stats,
                    {
                      id: `stat-${Date.now()}`,
                      value: 10,
                      suffix: "+",
                      label: "New Metric",
                      sublabel: "Short context",
                    },
                  ],
                })
              }
              className="theme-btn-secondary px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Counter
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {stats.map((st, idx) => (
              <div
                key={st.id}
                className="p-4 rounded-xl border space-y-3"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <div className="grid grid-cols-3 gap-2">
                  <Field label="Number">
                    <input
                      type="number"
                      value={st.value}
                      onChange={(e) => {
                        const next = [...stats];
                        next[idx] = { ...st, value: Number(e.target.value) || 0 };
                        onChange({ ...data, stats: next });
                      }}
                      className="admin-input"
                    />
                  </Field>
                  <Field label="Suffix">
                    <input
                      type="text"
                      value={st.suffix}
                      onChange={(e) => {
                        const next = [...stats];
                        next[idx] = { ...st, suffix: e.target.value };
                        onChange({ ...data, stats: next });
                      }}
                      className="admin-input"
                    />
                  </Field>
                  <div className="flex items-end justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...data,
                          stats: stats.filter((item) => item.id !== st.id),
                        })
                      }
                      className="w-9 h-9 rounded-lg border flex items-center justify-center text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      style={{ borderColor: "var(--border-subtle)" }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={st.label}
                    onChange={(e) => {
                      const next = [...stats];
                      next[idx] = { ...st, label: e.target.value };
                      onChange({ ...data, stats: next });
                    }}
                    placeholder="Label"
                    className="admin-input"
                  />
                  <input
                    type="text"
                    value={st.sublabel}
                    onChange={(e) => {
                      const next = [...stats];
                      next[idx] = { ...st, sublabel: e.target.value };
                      onChange({ ...data, stats: next });
                    }}
                    placeholder="Sublabel"
                    className="admin-input"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionCard>

      {/* About & Resume */}
      <SectionCard
        title="About Me, Personal Facts & Resume PDF"
        description="Bio paragraphs, avatar portrait, downloadable resume file, and core engineering highlights."
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Section Eyebrow">
            <input
              type="text"
              value={about.eyebrow}
              onChange={(e) => updateAbout({ eyebrow: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Current Role Title">
            <input
              type="text"
              value={about.currentRole}
              onChange={(e) => updateAbout({ currentRole: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Location">
            <input
              type="text"
              value={about.location}
              onChange={(e) => updateAbout({ location: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Experience Summary">
            <input
              type="text"
              value={about.yearsExperience}
              onChange={(e) => updateAbout({ yearsExperience: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Public Email">
            <input
              type="email"
              value={about.email}
              onChange={(e) => updateAbout({ email: e.target.value })}
              className="admin-input"
            />
          </Field>
          <Field label="Phone (Optional)">
            <input
              type="text"
              value={about.phone}
              onChange={(e) => updateAbout({ phone: e.target.value })}
              className="admin-input"
            />
          </Field>
        </div>

        <Field label="About Section Heading">
          <input
            type="text"
            value={about.heading}
            onChange={(e) => updateAbout({ heading: e.target.value })}
            className="admin-input"
          />
        </Field>

        <Field label="Bio Paragraphs (separate paragraphs with a blank line)">
          <textarea
            rows={6}
            value={about.bioParagraphs.join("\n\n")}
            onChange={(e) =>
              updateAbout({
                bioParagraphs: e.target.value
                  .split(/\n\s*\n/)
                  .map((p) => p.trim())
                  .filter(Boolean),
              })
            }
            className="admin-input"
          />
        </Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <FileUploadInput
            label="Profile Avatar Image"
            value={about.avatarUrl}
            onChange={(avatarUrl) => updateAbout({ avatarUrl })}
          />
          <FileUploadInput
            label="Resume PDF File"
            accept="application/pdf"
            isPdf
            value={about.resumeUrl}
            onChange={(resumeUrl) => updateAbout({ resumeUrl })}
          />
        </div>

        <Field label="Resume Button Label">
          <input
            type="text"
            value={about.resumeButtonText}
            onChange={(e) => updateAbout({ resumeButtonText: e.target.value })}
            className="admin-input max-w-sm"
          />
        </Field>

        {/* Highlights CRUD */}
        <div className="pt-2 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
              About Highlight Cards
            </span>
            <button
              type="button"
              onClick={() =>
                updateAbout({
                  highlights: [
                    ...about.highlights,
                    {
                      id: `hl-${Date.now()}`,
                      title: "New Pillar",
                      description: "Describe your core strength.",
                      icon: "Sparkles",
                    },
                  ],
                })
              }
              className="theme-btn-secondary px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Highlight
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            {about.highlights.map((hl, idx) => (
              <div
                key={hl.id}
                className="p-4 rounded-xl border space-y-2.5"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <div className="flex items-center gap-2">
                  <select
                    value={hl.icon}
                    onChange={(e) => {
                      const next = [...about.highlights];
                      next[idx] = { ...hl, icon: e.target.value };
                      updateAbout({ highlights: next });
                    }}
                    className="admin-input"
                  >
                    {ICON_CHOICES.map((ic) => (
                      <option key={ic} value={ic}>
                        {ic}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      updateAbout({
                        highlights: about.highlights.filter((h) => h.id !== hl.id),
                      })
                    }
                    className="w-9 h-9 rounded-lg border flex items-center justify-center text-rose-400 hover:bg-rose-500/10 shrink-0 cursor-pointer"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input
                  type="text"
                  value={hl.title}
                  onChange={(e) => {
                    const next = [...about.highlights];
                    next[idx] = { ...hl, title: e.target.value };
                    updateAbout({ highlights: next });
                  }}
                  placeholder="Title"
                  className="admin-input"
                />
                <textarea
                  rows={3}
                  value={hl.description}
                  onChange={(e) => {
                    const next = [...about.highlights];
                    next[idx] = { ...hl, description: e.target.value };
                    updateAbout({ highlights: next });
                  }}
                  placeholder="Description"
                  className="admin-input"
                />
              </div>
            ))}
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
