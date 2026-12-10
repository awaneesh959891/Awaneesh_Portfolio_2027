import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, ArrowUpRight, Sparkles } from "lucide-react";
import type { PortfolioData, SectionKey } from "@/types/portfolio";
import { MagneticButton } from "@/components/motion/MotionPrimitives";

interface NavbarProps {
  data: PortfolioData;
  activeMode: "dark" | "light";
  onToggleMode: () => void;
  onNavigateAdmin: () => void;
}

export function Navbar({
  data,
  activeMode,
  onToggleMode,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionKey>("hero");

  const navSections = data.sections.filter(
    (s) => s.visible && s.id !== "hero" && s.id !== "marquee"
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + 180;
      let current: SectionKey = "hero";
      for (const sec of navSections) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollPos) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navSections]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto mx-auto transition-all duration-300 flex items-center justify-between px-4 sm:px-6 ${
          scrolled
            ? "max-w-5xl py-2.5 rounded-2xl shadow-2xl border"
            : "max-w-7xl py-3.5 rounded-2xl border border-transparent"
        }`}
        style={{
          background: scrolled ? "var(--bg-glass)" : "transparent",
          backdropFilter: scrolled ? "blur(var(--glass-blur))" : "none",
          borderColor: scrolled ? "var(--border-subtle)" : "transparent",
        }}
      >
        {/* Brand */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 group font-display font-bold text-lg tracking-tight"
        >
          {data.site.logoUrl ? (
            <img
              src={data.site.logoUrl}
              alt={data.site.brandName}
              className="w-8 h-8 rounded-lg object-cover border border-white/10"
            />
          ) : (
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-md"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              }}
            >
              <Sparkles className="w-4 h-4" />
            </span>
          )}
          <span style={{ color: "var(--text-primary)" }}>
            {data.site.brandName}
            <span className="accent-gradient-text">{data.site.brandHighlight}</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navSections.slice(0, 7).map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors"
                style={{
                  color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full -z-10"
                    style={{
                      background: "rgba(var(--accent-primary-rgb), 0.14)",
                      border: "1px solid rgba(var(--accent-primary-rgb), 0.3)",
                    }}
                  />
                )}
                {sec.label}
              </a>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {data.theme.allowVisitorThemeToggle && (
            <button
              type="button"
              onClick={onToggleMode}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-xl flex items-center justify-center border transition-colors hover:scale-105 cursor-pointer"
              style={{
                background: "var(--bg-glass)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              {activeMode === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          )}

          <div className="hidden sm:block">
            <MagneticButton
              href={data.site.navCtaLink || "#contact"}
              disabled={data.theme.animationIntensity === "minimal"}
              className="theme-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold"
            >
              {data.site.navCtaText}
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center border cursor-pointer"
            style={{
              background: "var(--bg-glass)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto lg:hidden mt-2.5 mx-auto max-w-5xl theme-card p-4 shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-2">
              {navSections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors"
                  style={{
                    color:
                      activeSection === sec.id
                        ? "var(--accent-primary)"
                        : "var(--text-secondary)",
                    background:
                      activeSection === sec.id
                        ? "rgba(var(--accent-primary-rgb), 0.12)"
                        : "transparent",
                  }}
                >
                  {sec.label}
                </a>
              ))}
            </div>
            <a
              href={data.site.navCtaLink || "#contact"}
              onClick={() => setMobileOpen(false)}
              className="mt-3 theme-btn-primary w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold"
            >
              {data.site.navCtaText}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
