import { Check, Star, Quote } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { Reveal, TiltCard } from "@/components/motion/MotionPrimitives";
import { DynamicIcon } from "@/components/ui/IconMap";

export function ServicesSection({ data }: { data: PortfolioData }) {
  const { services, sectionCopy, theme } = data;

  return (
    <section id="services" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <Reveal intensity={theme.animationIntensity} className="max-w-3xl space-y-3">
          <span
            className="text-xs font-mono-code font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--accent-primary)" }}
          >
            {sectionCopy.services.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {sectionCopy.services.heading}
          </h2>
          <p className="text-base" style={{ color: "var(--text-secondary)" }}>
            {sectionCopy.services.subheading}
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((srv, idx) => (
            <Reveal
              key={srv.id}
              delay={idx * 0.08}
              intensity={theme.animationIntensity}
            >
              <TiltCard intensity={theme.animationIntensity} className="p-6 sm:p-7 h-full flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(var(--accent-primary-rgb), 0.18), rgba(var(--accent-secondary-rgb), 0.18))",
                      color: "var(--accent-primary)",
                    }}
                  >
                    <DynamicIcon name={srv.icon} className="w-6 h-6" />
                  </div>
                  {srv.badge && (
                    <span
                      className="px-3 py-1 rounded-full text-[11px] font-mono-code font-semibold"
                      style={{
                        background: "rgba(var(--accent-primary-rgb), 0.14)",
                        color: "var(--accent-primary)",
                      }}
                    >
                      {srv.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold">{srv.title}</h3>
                <p
                  className="text-xs font-mono-code mt-1"
                  style={{ color: "var(--accent-secondary)" }}
                >
                  {srv.tagline}
                </p>
                <p
                  className="text-sm mt-3 leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {srv.description}
                </p>

                <ul
                  className="mt-6 pt-5 border-t space-y-2.5 flex-1"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  {srv.deliverables.map((del, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <Check
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: "var(--accent-primary)" }}
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection({ data }: { data: PortfolioData }) {
  const { testimonials, sectionCopy, theme } = data;

  return (
    <section id="testimonials" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <Reveal intensity={theme.animationIntensity} className="max-w-3xl space-y-3">
          <span
            className="text-xs font-mono-code font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--accent-primary)" }}
          >
            {sectionCopy.testimonials.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {sectionCopy.testimonials.heading}
          </h2>
          <p className="text-base" style={{ color: "var(--text-secondary)" }}>
            {sectionCopy.testimonials.subheading}
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => {
            const initials = t.author
              .split(" ")
              .map((w) => w[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();
            return (
              <Reveal
                key={t.id}
                delay={idx * 0.08}
                intensity={theme.animationIntensity}
              >
                <TiltCard intensity={theme.animationIntensity} className="p-6 sm:p-7 h-full flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: Math.min(5, Math.max(1, t.rating || 5)) }).map((_, s) => (
                          <Star
                            key={s}
                            className="w-4 h-4 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                      <Quote
                        className="w-6 h-6 opacity-30"
                        style={{ color: "var(--accent-primary)" }}
                      />
                    </div>
                    <p
                      className="text-sm sm:text-base leading-relaxed italic"
                      style={{ color: "var(--text-primary)" }}
                    >
                      "{t.quote}"
                    </p>
                  </div>

                  <div
                    className="flex items-center gap-3.5 pt-4 border-t"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    {t.avatarUrl ? (
                      <img
                        src={t.avatarUrl}
                        alt={t.author}
                        className="w-11 h-11 rounded-full object-cover"
                      />
                    ) : (
                      <div
                        className="w-11 h-11 rounded-full flex items-center justify-center text-white font-display font-bold text-sm shrink-0"
                        style={{
                          background:
                            "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                        }}
                      >
                        {initials}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-sm">{t.author}</p>
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                        {t.role}, {t.company}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
