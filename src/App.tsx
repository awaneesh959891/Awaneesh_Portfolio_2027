import { lazy, Suspense, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Loader2 } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { DEFAULT_PORTFOLIO } from "@/data/defaultPortfolio";
import { portfolioApi } from "@/lib/api";
import { applyThemeToDocument } from "@/lib/theme";
import { PortfolioPage } from "@/components/portfolio/PortfolioPage";

const AdminDashboard = lazy(() =>
  import("@/components/admin/AdminDashboard").then((m) => ({
    default: m.AdminDashboard,
  }))
);

export function App() {
  const [route, setRoute] = useState<string>(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  const [data, setData] = useState<PortfolioData>(DEFAULT_PORTFOLIO);
  const [loading, setLoading] = useState(true);
  const [visitorModeOverride, setVisitorModeOverride] = useState<"dark" | "light" | null>(
    null
  );

  const isAdmin = route.startsWith("/admin");
  const activeMode = visitorModeOverride || data.theme.mode;

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    portfolioApi
      .getPortfolio()
      .then((res) => {
        setData(res);
      })
      .catch(() => {
        // Fallback to default seed data if offline
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    applyThemeToDocument(data.theme, isAdmin ? undefined : activeMode);
  }, [data.theme, activeMode, isAdmin]);

  const navigate = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
      setRoute(path);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  };

  const toggleVisitorMode = () => {
    setVisitorModeOverride((prev) => {
      const current = prev || data.theme.mode;
      return current === "dark" ? "light" : "dark";
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3">
        <Loader2
          className="w-8 h-8 animate-spin"
          style={{ color: "var(--accent-primary)" }}
        />
        <p className="text-xs font-mono-code" style={{ color: "var(--text-muted)" }}>
          Loading Portfolio Studio...
        </p>
      </div>
    );
  }

  return (
    <MotionConfig
      reducedMotion={data.theme.animationIntensity === "minimal" ? "always" : "user"}
    >
      {isAdmin ? (
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center">
              <Loader2
                className="w-8 h-8 animate-spin"
                style={{ color: "var(--accent-primary)" }}
              />
            </div>
          }
        >
          <AdminDashboard
            serverData={data}
            onServerDataUpdated={(next) => {
              setData(next);
              setVisitorModeOverride(null);
            }}
            onNavigatePortfolio={() => navigate("/")}
          />
        </Suspense>
      ) : (
        <PortfolioPage
          data={data}
          activeMode={activeMode}
          onToggleMode={toggleVisitorMode}
          onNavigateAdmin={() => navigate("/admin")}
        />
      )}
    </MotionConfig>
  );
}

export default App;
