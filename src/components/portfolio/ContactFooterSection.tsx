import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Copy,
  Check,
  MapPin,
  Phone,
  Clock,
  Sparkles,
  ArrowUp,
  Settings,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { Reveal, TiltCard } from "@/components/motion/MotionPrimitives";
import { SocialIcon } from "@/components/ui/IconMap";
import { portfolioApi } from "@/lib/api";

const ENGAGEMENT_TAGS = [
  "Full-Time Role",
  "Contract / Consulting",
  "Project Inquiry",
  "General Hello",
];

export function ContactSection({ data }: { data: PortfolioData }) {
  const { contact, about, socials, theme } = data;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [budget, setBudget] = useState("Project Inquiry");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(about.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await portfolioApi.sendMessage({
        name,
        email,
        subject: subject || budget,
        budget,
        message,
      });
      setSent(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <Reveal
            intensity={theme.animationIntensity}
            className="lg:col-span-5 space-y-6"
          >
            <span
              className="text-xs font-mono-code font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--accent-primary)" }}
            >
              {contact.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              {contact.heading}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {contact.subheading}
            </p>

            <TiltCard intensity={theme.animationIntensity} className="p-6 space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-mono-code uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                  Direct Email
                </p>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${about.email}`}
                    className="font-display font-bold text-lg truncate hover:underline"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    {about.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                    style={{
                      background: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div
                className="pt-4 border-t space-y-2.5 text-sm"
                style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
              >
                <p className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0" style={{ color: "var(--accent-primary)" }} />
                  {about.location}
                </p>
                {about.phone && (
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 shrink-0" style={{ color: "var(--accent-primary)" }} />
                    <a
                      href={`tel:${about.phone.replace(/\s+/g, "")}`}
                      className="hover:underline"
                    >
                      {about.phone}
                    </a>
                  </p>
                )}
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 shrink-0" style={{ color: "var(--accent-primary)" }} />
                  {contact.responseTime}
                </p>
                <p className="text-xs pt-1" style={{ color: "var(--text-muted)" }}>
                  {contact.availabilityNote}
                </p>
              </div>

              {socials.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {socials.map((s) => (
                    <a
                      key={s.id}
                      href={s.url}
                      target={s.platform === "email" ? undefined : "_blank"}
                      rel="noreferrer"
                      className="px-3 py-2 rounded-xl border text-xs font-medium inline-flex items-center gap-2 hover:scale-105 transition-transform"
                      style={{
                        background: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <SocialIcon platform={s.platform} className="w-3.5 h-3.5" />
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </TiltCard>
          </Reveal>

          {/* Right Interactive Form */}
          <Reveal
            delay={0.1}
            intensity={theme.animationIntensity}
            className="lg:col-span-7"
          >
            <div className="theme-card p-6 sm:p-8">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div
                    className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center"
                    style={{
                      background: "rgba(var(--accent-primary-rgb), 0.16)",
                      color: "var(--accent-primary)",
                    }}
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold">Message Sent!</h3>
                  <p
                    className="text-sm sm:text-base max-w-md mx-auto"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {contact.formSuccessMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="theme-btn-secondary px-5 py-2.5 text-sm font-medium mt-2 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-mono-code uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                      Topic
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {ENGAGEMENT_TAGS.map((tag) => {
                        const active = budget === tag;
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setBudget(tag)}
                            className="px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer"
                            style={{
                              background: active
                                ? "rgba(var(--accent-primary-rgb), 0.18)"
                                : "var(--bg-surface)",
                              borderColor: active
                                ? "var(--accent-primary)"
                                : "var(--border-subtle)",
                              color: active
                                ? "var(--accent-primary)"
                                : "var(--text-secondary)",
                            }}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Cooper"
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        className="admin-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                      Subject
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Building a next-gen platform / Senior role opportunity"
                      className="admin-input"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your goals, timeline, or role..."
                      className="admin-input resize-y"
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-xl px-4 py-2.5">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="theme-btn-primary w-full py-3.5 px-6 text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer({
  data,
  onNavigateAdmin,
}: {
  data: PortfolioData;
  onNavigateAdmin: () => void;
}) {
  const { site, socials, sections } = data;
  const visibleSections = sections.filter(
    (s) => s.visible && s.id !== "hero" && s.id !== "marquee"
  );

  return (
    <footer
      className="border-t mt-12 px-4 sm:px-6 lg:px-8 py-12"
      style={{
        borderColor: "var(--border-subtle)",
        background: "var(--bg-surface)",
      }}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="space-y-3 max-w-md">
            <a
              href="#hero"
              className="inline-flex items-center gap-2 font-display font-bold text-xl"
            >
              <span
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white"
                style={{
                  background:
                    "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              {site.brandName}
              <span className="accent-gradient-text">{site.brandHighlight}</span>
            </a>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {site.footerTagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 items-start">
            {visibleSections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="text-sm transition-colors hover:text-[var(--accent-primary)]"
                style={{ color: "var(--text-secondary)" }}
              >
                {sec.label}
              </a>
            ))}
          </div>
        </div>

        <div
          className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
        >
          <p>© {new Date().getFullYear()} {site.copyrightText}</p>

          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target={s.platform === "email" ? undefined : "_blank"}
                rel="noreferrer"
                title={s.label}
                className="w-8 h-8 rounded-lg flex items-center justify-center border hover:text-[var(--accent-primary)] transition-colors"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <SocialIcon platform={s.platform} className="w-3.5 h-3.5" />
              </a>
            ))}

            {site.showAdminLinkInFooter && (
              <button
                type="button"
                onClick={onNavigateAdmin}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <Settings className="w-3.5 h-3.5" /> Admin Studio
              </button>
            )}

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="w-8 h-8 rounded-lg flex items-center justify-center border hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
