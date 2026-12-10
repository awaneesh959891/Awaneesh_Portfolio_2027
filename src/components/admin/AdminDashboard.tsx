import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Palette,
  Globe,
  UserCircle2,
  FileText,
  FolderKanban,
  Code2,
  Briefcase,
  Sparkles,
  BookOpen,
  Inbox,
  ShieldCheck,
  Save,
  Undo2,
  ExternalLink,
  LogOut,
  Lock,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
} from "lucide-react";
import type {
  AnalyticsData,
  ContactMessage,
  PortfolioData,
} from "@/types/portfolio";
import { portfolioApi } from "@/lib/api";
import { applyThemeToDocument } from "@/lib/theme";
import { OverviewTab } from "@/components/admin/OverviewTab";
import { ThemeLayoutTab } from "@/components/admin/ThemeLayoutTab";
import {
  SiteIdentityTab,
  HeroAboutTab,
} from "@/components/admin/IdentityHeroAboutTab";
import { ResumeManagerTab } from "@/components/admin/ResumeManagerTab";
import { ProjectsTab, SkillsTab } from "@/components/admin/ProjectsSkillsTab";
import {
  ExperienceTab,
  ServicesTestimonialsTab,
} from "@/components/admin/ExperienceServicesTab";
import { BlogContactTab } from "@/components/admin/BlogContactTab";
import {
  MessagesInboxTab,
  BackupSecurityTab,
} from "@/components/admin/MessagesSecurityTab";

type AdminTabId =
  | "overview"
  | "theme"
  | "identity"
  | "hero-about"
  | "resume"
  | "projects"
  | "skills"
  | "experience"
  | "services"
  | "blog-contact"
  | "messages"
  | "security";

interface AdminDashboardProps {
  serverData: PortfolioData;
  onServerDataUpdated: (next: PortfolioData) => void;
  onNavigatePortfolio: () => void;
}

const NAV_ITEMS: Array<{
  id: AdminTabId;
  label: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}> = [
  { id: "overview", label: "Overview & Analytics", icon: LayoutDashboard },
  { id: "theme", label: "Theme, Motion & Layout", icon: Palette },
  { id: "identity", label: "Site Identity & Socials", icon: Globe },
  { id: "hero-about", label: "Hero, Stats & About", icon: UserCircle2 },
  { id: "resume", label: "Resume PDF Manager", icon: FileText },
  { id: "projects", label: "Projects & Case Studies", icon: FolderKanban },
  { id: "skills", label: "Skills & Tech Stack", icon: Code2 },
  { id: "experience", label: "Experience & Education", icon: Briefcase },
  { id: "services", label: "Services & Testimonials", icon: Sparkles },
  { id: "blog-contact", label: "Articles & Contact", icon: BookOpen },
  { id: "messages", label: "Messages Inbox", icon: Inbox },
  { id: "security", label: "Backup & Security", icon: ShieldCheck },
];

export function AdminDashboard({
  serverData,
  onServerDataUpdated,
  onNavigatePortfolio,
}: AdminDashboardProps) {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTabId>("overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [draft, setDraft] = useState<PortfolioData>(serverData);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ text: string; isError?: boolean } | null>(null);

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);

  const isDirty = JSON.stringify(draft) !== JSON.stringify(serverData);
  const unreadCount = messages.filter((m) => !m.read).length;

  const notify = (text: string, isError = false) => {
    setToast({ text, isError });
    setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 3500);
  };

  // Live preview theme changes inside Admin Studio
  useEffect(() => {
    applyThemeToDocument(draft.theme);
  }, [draft.theme]);

  useEffect(() => {
    document.title = `Admin Studio — ${draft.site.brandName}${draft.site.brandHighlight}`;
  }, [draft.site.brandName, draft.site.brandHighlight]);

  const loadAdminExtras = async () => {
    try {
      const [msgs, stats] = await Promise.all([
        portfolioApi.getMessages(),
        portfolioApi.getAnalytics(),
      ]);
      setMessages(msgs);
      setAnalytics(stats);
    } catch {
      // Ignore if unauthenticated
    }
  };

  useEffect(() => {
    portfolioApi
      .getSession()
      .then((res) => {
        setAuthenticated(res.authenticated);
        if (res.authenticated) loadAdminExtras();
      })
      .finally(() => setCheckingAuth(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      await portfolioApi.login(password);
      setAuthenticated(true);
      setPassword("");
      await loadAdminExtras();
      notify("Signed in to Admin Studio.");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Invalid password.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await portfolioApi.logout();
    setAuthenticated(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const saved = await portfolioApi.savePortfolio(draft);
      setDraft(saved);
      onServerDataUpdated(saved);
      notify("All changes published to your live portfolio!");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Failed to save changes.", true);
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = () => {
    setDraft(serverData);
    notify("Draft reverted to last saved version.");
  };

  const handleResetServer = async () => {
    try {
      const reset = await portfolioApi.resetPortfolio();
      setDraft(reset);
      onServerDataUpdated(reset);
      notify("Portfolio reset to factory defaults.");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Reset failed.", true);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--accent-primary)" }} />
      </div>
    );
  }

  // Login Gate
  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
        <div className="bg-dot-grid absolute inset-0 opacity-60 -z-10" />
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="w-full max-w-md theme-card p-7 sm:p-8 space-y-6 shadow-2xl"
        >
          <div className="space-y-2 text-center">
            <div
              className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center text-white shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              }}
            >
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-display text-2xl font-bold pt-2">Portfolio Admin Studio</h1>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Sign in to customize every section, color, animation, project, and message.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                Admin Password
              </label>
              <input
                type="password"
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="admin-input"
              />
            </div>

            {loginError && (
              <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3.5 py-2.5">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="theme-btn-primary w-full py-3 text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {loggingIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Verifying...
                </>
              ) : (
                "Unlock Admin Dashboard"
              )}
            </button>
          </form>

          <div
            className="p-3.5 rounded-xl border text-xs space-y-1"
            style={{
              background: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            <p>
              Default password:{" "}
              <code className="font-mono-code font-bold" style={{ color: "var(--accent-primary)" }}>
                admin123
              </code>
            </p>
            <p style={{ color: "var(--text-muted)" }}>
              You can change it anytime under <strong>Backup &amp; Security</strong>.
            </p>
          </div>

          <button
            type="button"
            onClick={onNavigatePortfolio}
            className="w-full text-center text-xs hover:underline cursor-pointer"
            style={{ color: "var(--text-muted)" }}
          >
            ← Back to Public Portfolio
          </button>
        </motion.div>
      </div>
    );
  }

  const activeNav = NAV_ITEMS.find((n) => n.id === activeTab)!;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:flex lg:w-72 shrink-0 flex-col border-r sticky top-0 h-screen"
        style={{
          background: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="p-5 border-b flex items-center justify-between" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="flex items-center gap-2.5">
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              }}
            >
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <p className="font-display font-bold text-sm leading-tight">
                {draft.site.brandName}
                <span className="accent-gradient-text">{draft.site.brandHighlight}</span>
              </p>
              <p className="text-[11px] font-mono-code" style={{ color: "var(--text-muted)" }}>
                Admin Studio
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className="w-full relative flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer"
                style={{
                  color: active ? "var(--text-primary)" : "var(--text-secondary)",
                }}
              >
                {active && (
                  <motion.span
                    layoutId="admin-sidebar-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl -z-10 border"
                    style={{
                      background: "rgba(var(--accent-primary-rgb), 0.14)",
                      borderColor: "rgba(var(--accent-primary-rgb), 0.35)",
                    }}
                  />
                )}
                <span className="flex items-center gap-2.5 truncate">
                  <Icon
                    className="w-4 h-4 shrink-0"
                    style={{
                      color: active ? "var(--accent-primary)" : "var(--text-muted)",
                    }}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === "messages" && unreadCount > 0 && (
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-mono-code font-bold text-white"
                    style={{ background: "var(--accent-primary)" }}
                  >
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t space-y-2" style={{ borderColor: "var(--border-subtle)" }}>
          <button
            type="button"
            onClick={onNavigatePortfolio}
            className="theme-btn-secondary w-full py-2 px-3 text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Live Portfolio
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full py-2 px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-rose-500/10 text-rose-400 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Top Action Bar */}
        <header
          className="sticky top-0 z-40 px-4 sm:px-6 lg:px-8 py-3.5 border-b backdrop-blur-xl flex flex-wrap items-center justify-between gap-3"
          style={{
            background: "var(--bg-glass)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              className="lg:hidden w-9 h-9 rounded-xl border flex items-center justify-center cursor-pointer"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              {mobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <div>
              <h1 className="font-display font-bold text-lg sm:text-xl leading-tight">
                {activeNav.label}
              </h1>
              <p className="text-xs hidden sm:block" style={{ color: "var(--text-muted)" }}>
                Last published: {new Date(serverData.updatedAt).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {isDirty && (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                Unsaved changes
              </span>
            )}

            {isDirty && (
              <button
                type="button"
                onClick={handleDiscard}
                className="theme-btn-secondary px-3 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" /> Discard
              </button>
            )}

            <button
              type="button"
              onClick={handleSave}
              disabled={saving || !isDirty}
              className="theme-btn-primary px-4 py-2 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-45"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" /> Save Changes
                </>
              )}
            </button>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-b px-4 py-3 space-y-1"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="grid grid-cols-2 gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileMenu(false);
                      }}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-left cursor-pointer"
                      style={{
                        background:
                          activeTab === item.id
                            ? "rgba(var(--accent-primary-rgb), 0.16)"
                            : "transparent",
                        color:
                          activeTab === item.id
                            ? "var(--accent-primary)"
                            : "var(--text-secondary)",
                      }}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={onNavigatePortfolio}
                  className="theme-btn-secondary flex-1 py-2 text-xs font-semibold"
                >
                  View Site
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl text-xs text-rose-400 border border-rose-500/30"
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Workspace Canvas */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {activeTab === "overview" && (
            <OverviewTab
              data={draft}
              analytics={analytics}
              messages={messages}
              onSwitchTab={(t) => setActiveTab(t as AdminTabId)}
            />
          )}
          {activeTab === "theme" && (
            <ThemeLayoutTab data={draft} onChange={setDraft} />
          )}
          {activeTab === "identity" && (
            <SiteIdentityTab data={draft} onChange={setDraft} />
          )}
          {activeTab === "hero-about" && (
            <HeroAboutTab data={draft} onChange={setDraft} />
          )}
          {activeTab === "resume" && (
            <ResumeManagerTab
              data={draft}
              onChange={setDraft}
              onLivePortfolioSync={(saved) => {
                setDraft((prev) => ({
                  ...prev,
                  updatedAt: saved.updatedAt,
                  about: {
                    ...prev.about,
                    resumeUrl: saved.about.resumeUrl,
                  },
                }));
                onServerDataUpdated(saved);
              }}
              onNotify={notify}
            />
          )}
          {activeTab === "projects" && (
            <ProjectsTab data={draft} onChange={setDraft} />
          )}
          {activeTab === "skills" && (
            <SkillsTab data={draft} onChange={setDraft} />
          )}
          {activeTab === "experience" && (
            <ExperienceTab data={draft} onChange={setDraft} />
          )}
          {activeTab === "services" && (
            <ServicesTestimonialsTab data={draft} onChange={setDraft} />
          )}
          {activeTab === "blog-contact" && (
            <BlogContactTab data={draft} onChange={setDraft} />
          )}
          {activeTab === "messages" && (
            <MessagesInboxTab
              messages={messages}
              onMessagesChange={setMessages}
            />
          )}
          {activeTab === "security" && (
            <BackupSecurityTab
              data={draft}
              onImportData={setDraft}
              onResetServer={handleResetServer}
              onNotify={notify}
            />
          )}
        </main>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-5 right-5 z-[120] px-4 py-3 rounded-2xl border shadow-2xl flex items-center gap-2.5 text-sm font-medium backdrop-blur-xl"
            style={{
              background: "var(--bg-surface)",
              borderColor: toast.isError
                ? "rgba(244, 63, 94, 0.5)"
                : "rgba(var(--accent-primary-rgb), 0.5)",
              color: "var(--text-primary)",
            }}
          >
            {toast.isError ? (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "var(--accent-primary)" }} />
            )}
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
