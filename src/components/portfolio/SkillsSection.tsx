import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { PortfolioData } from "@/types/portfolio";
import { Reveal, TiltCard } from "@/components/motion/MotionPrimitives";
import { DynamicIcon } from "@/components/ui/IconMap";

export function SkillsSection({ data }: { data: PortfolioData }) {
  const { skillCategories, sectionCopy, theme } = data;
  const [selectedCatId, setSelectedCatId] = useState<string>("all");

  const visibleCategories =
    selectedCatId === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedCatId);

  return (
    <section id="skills" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Heading */}
        <Reveal intensity={theme.animationIntensity} className="max-w-3xl space-y-3">
          <span
            className="text-xs font-mono-code font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--accent-primary)" }}
          >
            {sectionCopy.skills.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {sectionCopy.skills.heading}
          </h2>
          <p className="text-base" style={{ color: "var(--text-secondary)" }}>
            {sectionCopy.skills.subheading}
          </p>
        </Reveal>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {[{ id: "all", name: "All Disciplines" }, ...skillCategories].map((tab) => {
            const active = selectedCatId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCatId(tab.id)}
                className="relative px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer"
                style={{
                  color: active ? "#ffffff" : "var(--text-secondary)",
                }}
              >
                {active && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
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
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Categories Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className={`grid gap-6 ${
              visibleCategories.length === 1
                ? "grid-cols-1 max-w-3xl"
                : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {visibleCategories.map((cat) => (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32 }}
              >
                <TiltCard intensity={theme.animationIntensity} className="p-6 h-full flex flex-col">
                  <div className="flex items-start gap-3.5 mb-6">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: "rgba(var(--accent-primary-rgb), 0.14)",
                        color: "var(--accent-primary)",
                      }}
                    >
                      <DynamicIcon name={cat.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg">{cat.name}</h3>
                      <p
                        className="text-xs mt-1 leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 mt-auto">
                    {cat.skills.map((skill, idx) => (
                      <div key={skill.id} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium">{skill.name}</span>
                          <div className="flex items-center gap-2 text-xs">
                            {skill.tag && (
                              <span
                                className="px-2 py-0.5 rounded-md font-mono-code text-[11px]"
                                style={{
                                  background: "rgba(var(--accent-secondary-rgb), 0.14)",
                                  color: "var(--accent-secondary)",
                                }}
                              >
                                {skill.tag}
                              </span>
                            )}
                            <span
                              className="font-mono-code font-semibold"
                              style={{ color: "var(--accent-primary)" }}
                            >
                              {skill.level}%
                            </span>
                          </div>
                        </div>
                        <div
                          className="h-2 rounded-full overflow-hidden"
                          style={{ background: "var(--border-subtle)" }}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${Math.min(100, Math.max(5, skill.level))}%` }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{
                              duration: theme.animationIntensity === "minimal" ? 0.1 : 0.85,
                              delay: idx * 0.05,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="h-full rounded-full"
                            style={{
                              background:
                                "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
