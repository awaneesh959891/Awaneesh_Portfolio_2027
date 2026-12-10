import {
  Eye,
  MousePointerClick,
  Mail,
  Download,
  FolderKanban,
  FileText,
  Palette,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import type {
  AnalyticsData,
  ContactMessage,
  PortfolioData,
} from "@/types/portfolio";
import { SectionCard } from "@/components/admin/AdminFields";

interface OverviewTabProps {
  data: PortfolioData;
  analytics: AnalyticsData | null;
  messages: ContactMessage[];
  onSwitchTab: (tab: string) => void;
}

export function OverviewTab({
  data,
  analytics,
  messages,
  onSwitchTab,
}: OverviewTabProps) {
  const unreadCount = messages.filter((m) => !m.read).length;
  const totalSkills = data.skillCategories.reduce((s, c) => s + c.skills.length, 0);
  const daily = analytics?.daily.slice(-7) || [];
  const maxViews = Math.max(10, ...daily.map((d) => d.views));

  const topProjects = Object.entries(analytics?.topProjects || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const maxProjClicks = Math.max(1, ...(topProjects.map(([, v]) => v)));

  const kpis = [
    {
      label: "Total Page Views",
      value: analytics?.totalViews ?? 0,
      icon: Eye,
      accent: "var(--accent-primary)",
      note: "Live visitor telemetry",
    },
    {
      label: "Project Case Studies Opened",
      value: analytics?.projectClicks ?? 0,
      icon: MousePointerClick,
      accent: "var(--accent-secondary)",
      note: `${data.projects.length} published projects`,
    },
    {
      label: "Unread Messages",
      value: unreadCount,
      icon: Mail,
      accent: "#f59e0b",
      note: `${messages.length} total in inbox`,
    },
    {
      label: "Resume Interactions",
      value: analytics?.resumeDownloads ?? 0,
      icon: Download,
      accent: "#06b6d4",
      note: `${totalSkills} skills showcased`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div
              key={k.label}
              className="rounded-2xl border p-5 flex flex-col justify-between gap-4"
              style={{
                background: "var(--bg-glass)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                  {k.label}
                </span>
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{
                    background: "var(--bg-surface)",
                    color: k.accent,
                  }}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div>
                <p className="font-display text-3xl font-bold">{k.value}</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                  {k.note}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts & Top Projects */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <SectionCard
            title="7-Day Portfolio Traffic"
            description="Daily unique session page views and interactive project clicks."
          >
            <div className="h-56 flex items-end justify-between gap-2 sm:gap-4 pt-4">
              {daily.map((day) => {
                const viewPct = Math.max(8, Math.round((day.views / maxViews) * 100));
                const clickPct = Math.max(4, Math.round((day.projectClicks / maxViews) * 100));
                return (
                  <div
                    key={day.date}
                    className="flex-1 h-full flex flex-col items-center justify-end gap-2 group"
                  >
                    <div className="w-full flex-1 flex items-end justify-center gap-1.5">
                      <div
                        title={`${day.views} views on ${day.date}`}
                        style={{
                          height: `${viewPct}%`,
                          background:
                            "linear-gradient(180deg, var(--accent-primary), rgba(var(--accent-primary-rgb), 0.35))",
                        }}
                        className="w-3 sm:w-5 rounded-t-md transition-all duration-300 group-hover:brightness-125"
                      />
                      <div
                        title={`${day.projectClicks} project clicks on ${day.date}`}
                        style={{
                          height: `${clickPct}%`,
                          background:
                            "linear-gradient(180deg, var(--accent-secondary), rgba(var(--accent-secondary-rgb), 0.35))",
                        }}
                        className="w-2.5 sm:w-4 rounded-t-md transition-all duration-300 group-hover:brightness-125"
                      />
                    </div>
                    <div className="text-center">
                      <p className="text-[11px] font-mono-code font-semibold">{day.views}</p>
                      <p className="text-[10px] font-mono-code" style={{ color: "var(--text-muted)" }}>
                        {day.date.slice(5)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-5 pt-2 text-xs" style={{ color: "var(--text-secondary)" }}>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-sm" style={{ background: "var(--accent-primary)" }} />
                Page Views
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-sm" style={{ background: "var(--accent-secondary)" }} />
                Project Clicks
              </span>
            </div>
          </SectionCard>
        </div>

        <div className="lg:col-span-5">
          <SectionCard
            title="Most Explored Projects"
            description="Case study modal engagement across your portfolio."
          >
            <div className="space-y-4">
              {topProjects.map(([title, clicks]) => (
                <div key={title} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium truncate pr-3">{title}</span>
                    <span className="font-mono-code font-semibold shrink-0" style={{ color: "var(--accent-primary)" }}>
                      {clicks}
                    </span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--border-subtle)" }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.round((clicks / maxProjClicks) * 100)}%`,
                        background:
                          "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
                      }}
                    />
                  </div>
                </div>
              ))}
              {topProjects.length === 0 && (
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  No project clicks tracked yet.
                </p>
              )}
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Quick Actions & Recent Messages */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5">
          <SectionCard title="Quick Studio Actions" description="Jump straight into high-impact edits.">
            <div className="grid gap-2.5">
              {[
                {
                  tab: "theme",
                  icon: Palette,
                  title: "Customize Theme, Colors & Animations",
                  sub: "Live color palettes, typography, section visibility & order",
                },
                {
                  tab: "projects",
                  icon: FolderKanban,
                  title: "Manage Projects & Case Studies",
                  sub: `${data.projects.length} projects currently live`,
                },
                {
                  tab: "resume",
                  icon: FileText,
                  title: "Add, Update or Delete Resume PDF",
                  sub: data.about.resumeUrl
                    ? "PDF resume is live — preview, replace, or delete"
                    : "Upload your PDF resume to enable public downloads",
                },
                {
                  tab: "hero-about",
                  icon: Sparkles,
                  title: "Update Hero, Stats & Bio",
                  sub: "Edit headlines, rotating roles, stats, and avatar",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.tab}
                    type="button"
                    onClick={() => onSwitchTab(item.tab)}
                    className="w-full text-left p-3.5 rounded-xl border flex items-center justify-between gap-3 hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
                    style={{
                      background: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{
                          background: "rgba(var(--accent-primary-rgb), 0.14)",
                          color: "var(--accent-primary)",
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{item.title}</p>
                        <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
                          {item.sub}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0" style={{ color: "var(--text-muted)" }} />
                  </button>
                );
              })}
            </div>
          </SectionCard>
        </div>

        <div className="lg:col-span-7">
          <SectionCard
            title="Recent Inbox Messages"
            description="Latest submissions from your portfolio contact form."
            action={
              <button
                type="button"
                onClick={() => onSwitchTab("messages")}
                className="text-xs font-semibold hover:underline cursor-pointer"
                style={{ color: "var(--accent-primary)" }}
              >
                Open Full Inbox →
              </button>
            }
          >
            <div className="space-y-3">
              {messages.slice(0, 4).map((m) => (
                <div
                  key={m.id}
                  onClick={() => onSwitchTab("messages")}
                  className="p-3.5 rounded-xl border flex items-start justify-between gap-4 cursor-pointer hover:border-[var(--accent-primary)] transition-colors"
                  style={{
                    background: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {!m.read && (
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ background: "var(--accent-primary)" }}
                        />
                      )}
                      <p className="text-sm font-semibold truncate">{m.name}</p>
                      <span className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
                        ({m.email})
                      </span>
                    </div>
                    <p className="text-xs font-medium mt-1 truncate">{m.subject}</p>
                    <p className="text-xs mt-0.5 line-clamp-1" style={{ color: "var(--text-secondary)" }}>
                      {m.message}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono-code shrink-0" style={{ color: "var(--text-muted)" }}>
                    {new Date(m.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
              {messages.length === 0 && (
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  No messages yet.
                </p>
              )}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
