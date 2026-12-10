import { Download, Eye, MapPin, Mail, Phone, Briefcase, Clock } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { Reveal, TiltCard, MagneticButton } from "@/components/motion/MotionPrimitives";
import { DynamicIcon } from "@/components/ui/IconMap";
import { portfolioApi } from "@/lib/api";

export function AboutSection({ data }: { data: PortfolioData }) {
  const { about, hero, theme } = data;
  const initials = (hero.name || "AS")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleResumeClick = () => {
    portfolioApi.trackEvent("resume_download");
  };

  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Identity & Facts Card */}
          <Reveal
            direction="right"
            intensity={theme.animationIntensity}
            className="lg:col-span-5"
          >
            <TiltCard intensity={theme.animationIntensity} className="p-6 sm:p-7 space-y-6">
              <div className="flex items-center gap-4">
                {about.avatarUrl ? (
                  <img
                    src={about.avatarUrl}
                    alt={hero.name}
                    className="w-20 h-20 rounded-2xl object-cover border"
                    style={{ borderColor: "var(--border-strong)" }}
                  />
                ) : (
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center font-display font-bold text-2xl text-white shadow-lg shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                    }}
                  >
                    {initials}
                  </div>
                )}
                <div>
                  <h3 className="font-display text-xl font-bold">{hero.name}</h3>
                  <p
                    className="text-sm font-medium mt-0.5"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    {about.currentRole}
                  </p>
                  <p
                    className="text-xs mt-1 inline-flex items-center gap-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    {about.location}
                  </p>
                </div>
              </div>

              <div
                className="grid grid-cols-1 gap-3 pt-4 border-t text-sm"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-2"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Clock className="w-4 h-4" /> Experience
                  </span>
                  <span className="font-medium">{about.yearsExperience}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-2"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Briefcase className="w-4 h-4" /> Focus
                  </span>
                  <span className="font-medium text-right">{about.currentRole}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-2 shrink-0"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Mail className="w-4 h-4" /> Email
                  </span>
                  <a
                    href={`mailto:${about.email}`}
                    className="font-medium truncate hover:underline"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    {about.email}
                  </a>
                </div>
                {about.phone && (
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-2 shrink-0"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <Phone className="w-4 h-4" /> Phone
                    </span>
                    <a
                      href={`tel:${about.phone.replace(/\s+/g, "")}`}
                      className="font-medium truncate hover:underline"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {about.phone}
                    </a>
                  </div>
                )}
              </div>

              <div className="pt-2">
                {about.resumeUrl ? (
                  <div className="flex items-center gap-2.5">
                    <MagneticButton
                      href={about.resumeUrl}
                      download={
                        about.resumeUrl.startsWith("/uploads/")
                          ? `${(hero.name || "Resume").replace(/\s+/g, "-")}-Resume.pdf`
                          : undefined
                      }
                      target={about.resumeUrl.startsWith("/uploads/") ? undefined : "_blank"}
                      rel="noreferrer"
                      onClick={handleResumeClick}
                      disabled={theme.animationIntensity === "minimal"}
                      className="theme-btn-primary w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold"
                    >
                      <Download className="w-4 h-4" />
                      {about.resumeButtonText || "Download Resume"}
                    </MagneticButton>
                    <a
                      href={about.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={handleResumeClick}
                      title="Preview Resume PDF"
                      className="theme-btn-secondary w-11 h-11 shrink-0 inline-flex items-center justify-center"
                    >
                      <Eye className="w-4 h-4" />
                    </a>
                  </div>
                ) : (
                  <MagneticButton
                    href="#contact"
                    onClick={handleResumeClick}
                    disabled={theme.animationIntensity === "minimal"}
                    className="theme-btn-secondary w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold"
                  >
                    <Download className="w-4 h-4" />
                    Request Full Resume
                  </MagneticButton>
                )}
              </div>
            </TiltCard>
          </Reveal>

          {/* Right Editorial Bio & Highlights */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal intensity={theme.animationIntensity} className="space-y-4">
              <span
                className="inline-block text-xs font-mono-code font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--accent-primary)" }}
              >
                {about.eyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                {about.heading}
              </h2>
              <div className="space-y-4 pt-1">
                {about.bioParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-3 gap-4">
              {about.highlights.map((item, i) => (
                <Reveal
                  key={item.id}
                  delay={i * 0.08}
                  intensity={theme.animationIntensity}
                >
                  <TiltCard intensity={theme.animationIntensity} className="p-5 h-full">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                      style={{
                        background: "rgba(var(--accent-primary-rgb), 0.14)",
                        color: "var(--accent-primary)",
                      }}
                    >
                      <DynamicIcon name={item.icon} className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-semibold text-base">
                      {item.title}
                    </h3>
                    <p
                      className="text-xs sm:text-sm mt-2 leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.description}
                    </p>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
