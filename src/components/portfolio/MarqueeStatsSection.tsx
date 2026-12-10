import type { PortfolioData } from "@/types/portfolio";
import { AnimatedCounter, Reveal } from "@/components/motion/MotionPrimitives";

export function MarqueeStatsSection({ data }: { data: PortfolioData }) {
  const items = data.marqueeItems.length
    ? data.marqueeItems
    : ["React", "TypeScript", ".NET", "Angular"];
  const doubled = [...items, ...items];

  return (
    <section id="marquee" className="py-10 space-y-12 overflow-hidden">
      {/* Infinite Tech Marquee */}
      <div
        className="marquee-wrapper relative py-4 border-y"
        style={{
          borderColor: "var(--border-subtle)",
          background: "var(--bg-glass)",
        }}
      >
        <div className="flex w-max animate-marquee gap-6 pr-6">
          {doubled.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-6 shrink-0"
            >
              <span
                className="font-display text-sm sm:text-base font-semibold tracking-wide whitespace-nowrap"
                style={{ color: "var(--text-secondary)" }}
              >
                {item}
              </span>
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: "var(--accent-primary)" }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* KPI Metrics Strip */}
      {data.stats.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {data.stats.map((stat, i) => (
              <Reveal
                key={stat.id}
                delay={i * 0.08}
                intensity={data.theme.animationIntensity}
              >
                <div className="theme-card p-5 sm:p-6 h-full flex flex-col justify-between">
                  <div className="font-display text-3xl sm:text-4xl font-bold accent-gradient-text">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-3">
                    <p
                      className="font-semibold text-sm sm:text-base"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {stat.label}
                    </p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {stat.sublabel}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
