import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { Reveal, TiltCard } from "@/components/motion/MotionPrimitives";

export function ExperienceSection({ data }: { data: PortfolioData }) {
  const { experience, education, sectionCopy, theme } = data;
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Heading */}
        <Reveal intensity={theme.animationIntensity} className="max-w-3xl space-y-3">
          <span
            className="text-xs font-mono-code font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--accent-primary)" }}
          >
            {sectionCopy.experience.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {sectionCopy.experience.heading}
          </h2>
          <p className="text-base" style={{ color: "var(--text-secondary)" }}>
            {sectionCopy.experience.subheading}
          </p>
        </Reveal>

        {/* Scroll-linked Vertical Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-12 space-y-8">
          {/* Background Rail */}
          <div
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] rounded-full"
            style={{ background: "var(--border-subtle)" }}
          />
          {/* Animated Glowing Rail */}
          <motion.div
            style={{
              height: theme.animationIntensity === "minimal" ? "100%" : lineHeight,
              background:
                "linear-gradient(180deg, var(--accent-primary), var(--accent-secondary))",
            }}
            className="absolute left-3 sm:left-4 top-2 w-[2px] rounded-full origin-top"
          />

          {experience.map((exp, idx) => (
            <Reveal
              key={exp.id}
              delay={idx * 0.08}
              intensity={theme.animationIntensity}
              className="relative"
            >
              {/* Node Dot */}
              <div
                className="absolute -left-[26px] sm:-left-[38px] top-6 w-4 h-4 rounded-full border-2 flex items-center justify-center"
                style={{
                  background: "var(--bg-canvas)",
                  borderColor: "var(--accent-primary)",
                  boxShadow: "0 0 16px rgba(var(--accent-primary-rgb), 0.55)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "var(--accent-primary)" }}
                />
              </div>

              <TiltCard intensity={theme.animationIntensity} className="p-6 sm:p-7 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold">{exp.role}</h3>
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-code font-medium"
                        style={{
                          background: "rgba(var(--accent-primary-rgb), 0.14)",
                          color: "var(--accent-primary)",
                        }}
                      >
                        {exp.type}
                      </span>
                    </div>
                    <p
                      className="font-semibold text-sm sm:text-base mt-1 inline-flex items-center gap-1.5"
                      style={{ color: "var(--accent-secondary)" }}
                    >
                      <Briefcase className="w-4 h-4" /> {exp.company}
                    </p>
                  </div>

                  <div
                    className="flex flex-wrap md:flex-col md:items-end gap-x-4 gap-y-1 text-xs font-mono-code"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {exp.summary}
                </p>

                {exp.achievements.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {exp.achievements.map((ach, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: "var(--accent-primary)" }}
                        />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.techStack.map((tech) => (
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
                )}
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Education & Certifications */}
        {education.length > 0 && (
          <div className="space-y-5 pt-4">
            <h3 className="font-display text-xl font-bold flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5" style={{ color: "var(--accent-primary)" }} />
              Education & Certifications
            </h3>
            <div className="grid md:grid-cols-2 gap-5">
              {education.map((edu, i) => (
                <Reveal
                  key={edu.id}
                  delay={i * 0.08}
                  intensity={theme.animationIntensity}
                >
                  <div className="theme-card p-5 sm:p-6 h-full flex flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-display font-bold text-base sm:text-lg">
                          {edu.degree}
                        </h4>
                        <p
                          className="text-sm font-medium mt-0.5"
                          style={{ color: "var(--accent-primary)" }}
                        >
                          {edu.institution}
                        </p>
                      </div>
                      <span
                        className="text-xs font-mono-code shrink-0 px-2.5 py-1 rounded-lg border"
                        style={{
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-muted)",
                        }}
                      >
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                      {edu.details}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
