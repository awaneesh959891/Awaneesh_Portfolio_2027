import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  Search,
  Sparkles,
  X,
  ArrowUpRight,
  Target,
  Wrench,
  TrendingUp,
} from "lucide-react";
import type { PortfolioData, ProjectItem } from "@/types/portfolio";
import { Reveal, TiltCard } from "@/components/motion/MotionPrimitives";
import { portfolioApi } from "@/lib/api";

export function ProjectsSection({ data }: { data: PortfolioData }) {
  const { projects, sectionCopy, theme } = data;
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ["All", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk = selectedCategory === "All" || p.category === selectedCategory;
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return catOk && searchOk;
    });
  }, [projects, selectedCategory, query]);

  const openProject = (project: ProjectItem) => {
    setActiveProject(project);
    portfolioApi.trackEvent("project_click", project.title);
  };

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal intensity={theme.animationIntensity} className="max-w-2xl space-y-3">
            <span
              className="text-xs font-mono-code font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--accent-primary)" }}
            >
              {sectionCopy.projects.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              {sectionCopy.projects.heading}
            </h2>
            <p className="text-base" style={{ color: "var(--text-secondary)" }}>
              {sectionCopy.projects.subheading}
            </p>
          </Reveal>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ color: "var(--text-muted)" }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition-all"
              style={{
                background: "var(--bg-glass)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="relative px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer"
                style={{ color: active ? "#ffffff" : "var(--text-secondary)" }}
              >
                {active && (
                  <motion.span
                    layoutId="project-category-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full -z-10"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                    }}
                  />
                )}
                {!active && (
                  <span
                    className="absolute inset-0 rounded-full -z-10 border"
                    style={{
                      background: "var(--bg-glass)",
                      borderColor: "var(--border-subtle)",
                    }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 gap-6 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <TiltCard
                  intensity={theme.animationIntensity}
                  accentHex={project.accentColor}
                  className="h-full flex flex-col cursor-pointer"
                  onClick={() => openProject(project)}
                >
                  {/* Visual Banner */}
                  <div className="relative h-52 sm:h-56 overflow-hidden border-b" style={{ borderColor: "var(--border-subtle)" }}>
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="w-full h-full relative p-6 flex flex-col justify-between overflow-hidden"
                        style={{
                          background: `radial-gradient(circle at 80% 20%, ${project.accentColor || "#10b981"}38, transparent 60%), linear-gradient(145deg, var(--bg-surface) 0%, var(--bg-surface-elevated) 100%)`,
                        }}
                      >
                        <div className="bg-dot-grid absolute inset-0 opacity-50" />
                        <div className="relative z-10 flex items-center justify-between">
                          <span
                            className="px-3 py-1 rounded-full text-xs font-mono-code font-semibold border"
                            style={{
                              borderColor: `${project.accentColor || "#10b981"}55`,
                              background: `${project.accentColor || "#10b981"}18`,
                              color: project.accentColor || "var(--accent-primary)",
                            }}
                          >
                            {project.category}
                          </span>
                          <span
                            className="text-xs font-mono-code"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {project.year}
                          </span>
                        </div>
                        <div className="relative z-10 flex items-end justify-between gap-4">
                          <div>
                            <div
                              className="w-10 h-1 rounded-full mb-3"
                              style={{ backgroundColor: project.accentColor || "var(--accent-primary)" }}
                            />
                            <p className="font-display text-2xl font-bold tracking-tight">
                              {project.title}
                            </p>
                          </div>
                          {project.featured && (
                            <span
                              className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full shrink-0"
                              style={{
                                background: "rgba(var(--accent-primary-rgb), 0.16)",
                                color: "var(--accent-primary)",
                              }}
                            >
                              <Sparkles className="w-3 h-3" /> Featured
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Metrics Floating Pill */}
                    {project.metrics && (
                      <div
                        className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-[11px] font-mono-code font-semibold backdrop-blur-md border"
                        style={{
                          background: "rgba(5, 7, 11, 0.72)",
                          borderColor: "rgba(255,255,255,0.14)",
                          color: "#f8fafc",
                        }}
                      >
                        {project.metrics}
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-xl font-bold group-hover:text-[var(--accent-primary)] transition-colors">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{ color: "var(--text-muted)" }}
                        />
                      </div>
                      <p
                        className="text-sm font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {project.tagline}
                      </p>
                      <p
                        className="text-sm leading-relaxed line-clamp-2"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md text-xs font-mono-code border"
                            style={{
                              background: "var(--bg-surface)",
                              borderColor: "var(--border-subtle)",
                              color: "var(--text-secondary)",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Footer Action Bar */}
                      <div
                        className="pt-4 border-t flex items-center justify-between"
                        style={{ borderColor: "var(--border-subtle)" }}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openProject(project);
                          }}
                          className="text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                          style={{ color: "var(--accent-primary)" }}
                        >
                          Read Case Study
                          <ArrowUpRight className="w-4 h-4" />
                        </button>

                        <div className="flex items-center gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              title="Source Code"
                              className="w-8 h-8 rounded-lg flex items-center justify-center border hover:scale-105 transition-transform"
                              style={{
                                borderColor: "var(--border-subtle)",
                                color: "var(--text-secondary)",
                              }}
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              title="Live Demo"
                              className="w-8 h-8 rounded-lg flex items-center justify-center border hover:scale-105 transition-transform"
                              style={{
                                borderColor: "var(--border-subtle)",
                                color: "var(--text-secondary)",
                              }}
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="theme-card p-12 text-center">
            <p style={{ color: "var(--text-secondary)" }}>
              No projects match "{query}". Try clearing your search filter.
            </p>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl border shadow-2xl"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-strong)",
              }}
            >
              {/* Modal Cover */}
              <div
                className="relative p-6 sm:p-8 border-b"
                style={{
                  borderColor: "var(--border-subtle)",
                  background: `radial-gradient(circle at 85% 15%, ${activeProject.accentColor || "#10b981"}35, transparent 58%), var(--bg-surface-elevated)`,
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close modal"
                  className="absolute top-5 right-5 w-9 h-9 rounded-xl flex items-center justify-center border cursor-pointer"
                  style={{
                    background: "var(--bg-glass)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-mono-code font-semibold"
                    style={{
                      background: `${activeProject.accentColor || "#10b981"}22`,
                      color: activeProject.accentColor || "var(--accent-primary)",
                    }}
                  >
                    {activeProject.category}
                  </span>
                  <span
                    className="text-xs font-mono-code"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {activeProject.year}
                  </span>
                  {activeProject.metrics && (
                    <span
                      className="px-3 py-1 rounded-full text-xs font-mono-code border"
                      style={{
                        borderColor: "var(--border-strong)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {activeProject.metrics}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold pr-10">
                  {activeProject.title}
                </h3>
                <p
                  className="text-sm sm:text-base mt-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {activeProject.tagline}
                </p>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                {activeProject.imageUrl && (
                  <img
                    src={activeProject.imageUrl}
                    alt={activeProject.title}
                    className="w-full max-h-72 object-cover rounded-2xl border"
                    style={{ borderColor: "var(--border-subtle)" }}
                  />
                )}

                <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {activeProject.description}
                </p>

                <div className="grid sm:grid-cols-3 gap-4">
                  {activeProject.challenge && (
                    <div
                      className="p-4 rounded-2xl border space-y-2"
                      style={{
                        background: "var(--bg-glass)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-amber-400">
                        <Target className="w-4 h-4" /> Challenge
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {activeProject.challenge}
                      </p>
                    </div>
                  )}
                  {activeProject.solution && (
                    <div
                      className="p-4 rounded-2xl border space-y-2"
                      style={{
                        background: "var(--bg-glass)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-sky-400">
                        <Wrench className="w-4 h-4" /> Architecture
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {activeProject.solution}
                      </p>
                    </div>
                  )}
                  {activeProject.impact && (
                    <div
                      className="p-4 rounded-2xl border space-y-2"
                      style={{
                        background: "var(--bg-glass)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-emerald-400">
                        <TrendingUp className="w-4 h-4" /> Impact
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {activeProject.impact}
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <h4 className="text-xs font-mono-code uppercase tracking-widest mb-2.5" style={{ color: "var(--text-muted)" }}>
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-mono-code border"
                        style={{
                          background: "var(--bg-surface-elevated)",
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-primary)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="pt-5 border-t flex flex-wrap gap-3"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="theme-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                    >
                      Launch Live Project <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="theme-btn-secondary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                    >
                      <Github className="w-4 h-4" /> View Source
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
