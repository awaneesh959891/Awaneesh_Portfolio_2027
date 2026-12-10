import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Download, Terminal, Sparkles } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { portfolioApi } from "@/lib/api";
import {
  MagneticButton,
  RotatingTypewriter,
  TiltCard,
} from "@/components/motion/MotionPrimitives";
import { SocialIcon } from "@/components/ui/IconMap";

const STATUS_DOT = {
  available: { color: "#10b981", label: "Available" },
  open: { color: "#38bdf8", label: "Open" },
  busy: { color: "#f59e0b", label: "Selective" },
};

export function HeroSection({ data }: { data: PortfolioData }) {
  const { hero, socials, theme } = data;
  const statusInfo = STATUS_DOT[hero.availabilityStatus] || STATUS_DOT.available;
  const anim = theme.animationIntensity;

  return (
    <section
      id="hero"
      className="relative min-h-[94vh] flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Availability Pill */}
          <motion.div
            initial={anim === "minimal" ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border text-xs sm:text-sm font-medium"
            style={{
              background: "var(--bg-glass)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span
                style={{ backgroundColor: statusInfo.color }}
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              />
              <span
                style={{ backgroundColor: statusInfo.color }}
                className="relative inline-flex rounded-full h-2.5 w-2.5"
              />
            </span>
            <span>{hero.availabilityText}</span>
          </motion.div>

          {/* Greeting + Name + Rotating Role */}
          <motion.div
            initial={anim === "minimal" ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-3"
          >
            <p
              className="text-sm sm:text-base font-medium tracking-wide uppercase"
              style={{ color: "var(--accent-primary)" }}
            >
              {hero.greeting} {hero.name}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-bold tracking-tight leading-[1.06]">
              {hero.headline}
            </h1>
            <div
              className="font-mono-code text-base sm:text-lg lg:text-xl font-medium pt-1 min-h-[1.8em]"
              style={{ color: "var(--text-secondary)" }}
            >
              <span style={{ color: "var(--accent-primary)" }} className="mr-2">
                &gt;_
              </span>
              <RotatingTypewriter roles={hero.rotatingRoles} />
            </div>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            initial={anim === "minimal" ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="text-base sm:text-lg leading-relaxed max-w-2xl"
            style={{ color: "var(--text-secondary)" }}
          >
            {hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={anim === "minimal" ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <MagneticButton
              href={hero.primaryCtaLink || "#projects"}
              disabled={anim === "minimal"}
              className="theme-btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold"
            >
              {hero.primaryCtaText}
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              href={hero.secondaryCtaLink || "#contact"}
              disabled={anim === "minimal"}
              className="theme-btn-secondary inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold"
            >
              {hero.secondaryCtaText}
            </MagneticButton>

            {data.about.resumeUrl && (
              <MagneticButton
                href={data.about.resumeUrl}
                download={
                  data.about.resumeUrl.startsWith("/uploads/")
                    ? `${(hero.name || "Resume").replace(/\s+/g, "-")}-Resume.pdf`
                    : undefined
                }
                target={data.about.resumeUrl.startsWith("/uploads/") ? undefined : "_blank"}
                rel="noreferrer"
                onClick={() => portfolioApi.trackEvent("resume_download")}
                disabled={anim === "minimal"}
                className="theme-btn-secondary inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold"
              >
                <Download className="w-4 h-4" style={{ color: "var(--accent-primary)" }} />
                {data.about.resumeButtonText || "Resume"}
              </MagneticButton>
            )}
          </motion.div>

          {/* Social Bar */}
          {socials.length > 0 && (
            <motion.div
              initial={anim === "minimal" ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="flex items-center gap-3 pt-4"
            >
              <span
                className="text-xs uppercase tracking-widest mr-1"
                style={{ color: "var(--text-muted)" }}
              >
                Connect
              </span>
              {socials.map((soc) => (
                <motion.a
                  key={soc.id}
                  href={soc.url}
                  target={soc.platform === "email" ? undefined : "_blank"}
                  rel="noreferrer"
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  title={soc.label}
                  className="w-10 h-10 rounded-xl flex items-center justify-center border transition-colors"
                  style={{
                    background: "var(--bg-glass)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <SocialIcon platform={soc.platform} className="w-4 h-4" />
                </motion.a>
              ))}
            </motion.div>
          )}
        </div>

        {/* Right Showcase Column */}
        <motion.div
          initial={anim === "minimal" ? false : { opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          {/* Ambient Glow behind Card */}
          <div
            className="absolute -inset-4 rounded-3xl blur-2xl opacity-35 -z-10"
            style={{
              background:
                "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
            }}
          />

          <TiltCard intensity={anim} className="p-1.5">
            {hero.heroImageUrl ? (
              <div className="relative overflow-hidden rounded-[calc(var(--radius-card)-4px)] aspect-[4/4.6]">
                <img
                  src={hero.heroImageUrl}
                  alt={hero.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white">
                  <p className="font-display font-bold text-xl">{hero.name}</p>
                  <p className="text-xs text-white/75 mt-0.5">
                    {hero.rotatingRoles[0]}
                  </p>
                </div>
              </div>
            ) : (
              <div
                className="rounded-[calc(var(--radius-card)-4px)] overflow-hidden"
                style={{ background: "var(--bg-surface)" }}
              >
                {/* Window Bar */}
                <div
                  className="flex items-center justify-between px-4 py-3 border-b"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div
                    className="flex items-center gap-1.5 text-xs font-mono-code"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    {hero.codeSnippetTitle || "engineer.config.ts"}
                  </div>
                  <span
                    className="text-[10px] font-mono-code px-2 py-0.5 rounded-full"
                    style={{
                      background: "rgba(var(--accent-primary-rgb), 0.14)",
                      color: "var(--accent-primary)",
                    }}
                  >
                    LIVE
                  </span>
                </div>

                {/* Code Body */}
                <div className="p-5 sm:p-6 font-mono-code text-xs sm:text-[13px] leading-7 overflow-x-auto">
                  {(hero.codeSnippetLines || []).map((line, idx) => (
                    <motion.div
                      key={idx}
                      initial={anim === "minimal" ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.35 + idx * 0.06 }}
                      className="flex gap-4"
                    >
                      <span
                        className="select-none w-5 text-right shrink-0"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {idx + 1}
                      </span>
                      <span
                        style={{
                          color: line.includes("export")
                            ? "var(--accent-secondary)"
                            : line.includes('"')
                              ? "var(--accent-primary)"
                              : "var(--text-primary)",
                        }}
                      >
                        {line}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom Status Strip */}
                <div
                  className="px-5 py-3.5 border-t flex items-center justify-between text-xs"
                  style={{
                    borderColor: "var(--border-subtle)",
                    background: "rgba(var(--accent-primary-rgb), 0.05)",
                  }}
                >
                  <span
                    className="inline-flex items-center gap-1.5 font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <Sparkles
                      className="w-3.5 h-3.5"
                      style={{ color: "var(--accent-primary)" }}
                    />
                    Full-Stack Architecture & Motion UI
                  </span>
                  <span
                    className="font-mono-code font-semibold"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    99.9% SLA
                  </span>
                </div>
              </div>
            )}
          </TiltCard>

          {/* Floating Tech Badges */}
          {hero.floatingBadges.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4 justify-center lg:justify-start">
              {hero.floatingBadges.map((badge, i) => (
                <motion.span
                  key={`${badge}-${i}`}
                  animate={
                    anim === "full"
                      ? { y: [0, i % 2 === 0 ? -4 : 4, 0] }
                      : undefined
                  }
                  transition={{
                    duration: 3.6 + i * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border shadow-sm"
                  style={{
                    background: "var(--bg-glass)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to content"
        animate={anim === "minimal" ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:flex flex-col items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 text-xs"
        style={{ color: "var(--text-muted)" }}
      >
        <span className="uppercase tracking-[0.2em] text-[10px]">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </motion.a>
    </section>
  );
}
