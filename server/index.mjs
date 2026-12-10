import express from "express";
import fs from "node:fs";
import path from "node:path";
import {
  ROOT_DIR,
  UPLOADS_DIR,
  getPortfolio,
  savePortfolio,
  resetPortfolio,
  getMessages,
  addMessage,
  updateMessage,
  deleteMessage,
  getAnalytics,
  recordAnalyticsEvent,
  verifyAdminPassword,
  changeAdminPassword,
  saveUploadedFile,
  getResumeInfo,
  uploadOrReplaceResume,
  deleteResumeFile,
  getResumeDownloadTarget,
} from "./storage.mjs";
import {
  createSessionToken,
  setSessionCookie,
  clearSessionCookie,
  isRequestAdmin,
  requireAdmin,
} from "./auth.mjs";

const isProd = process.argv.includes("--prod") || process.env.NODE_ENV === "production";
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || (isProd ? "0.0.0.0" : "127.0.0.1");

async function createApp() {
  const app = express();
  app.set("trust proxy", 1);
  app.use(express.json({ limit: "15mb" }));

  // Ensure uploads dir exists and serve uploaded assets
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  app.use("/uploads", express.static(UPLOADS_DIR, { maxAge: "7d" }));

  // Health
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, mode: isProd ? "production" : "development" });
  });

  // Portfolio Data
  app.get("/api/portfolio", async (_req, res) => {
    try {
      const data = await getPortfolio();
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message || "Failed to load portfolio data." });
    }
  });

  app.put("/api/portfolio", requireAdmin, async (req, res) => {
    try {
      if (!req.body || typeof req.body !== "object" || !req.body.hero || !req.body.theme) {
        return res.status(400).json({ error: "Invalid portfolio payload." });
      }
      const saved = await savePortfolio(req.body);
      res.json(saved);
    } catch (err) {
      res.status(500).json({ error: err.message || "Failed to save portfolio data." });
    }
  });

  app.post("/api/portfolio/reset", requireAdmin, async (_req, res) => {
    try {
      const data = await resetPortfolio();
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message || "Failed to reset portfolio data." });
    }
  });

  // Auth
  app.get("/api/auth/session", async (req, res) => {
    const authenticated = await isRequestAdmin(req);
    res.json({ authenticated });
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { password } = req.body || {};
      const valid = await verifyAdminPassword(password);
      if (!valid) {
        return res.status(401).json({ error: "Incorrect password. Default password is admin123." });
      }
      const token = await createSessionToken();
      setSessionCookie(res, token, req);
      res.json({ authenticated: true });
    } catch (err) {
      res.status(500).json({ error: err.message || "Authentication failed." });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    clearSessionCookie(res, req);
    res.json({ authenticated: false });
  });

  app.put("/api/auth/password", requireAdmin, async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body || {};
      if (!newPassword || String(newPassword).length < 6) {
        return res.status(400).json({ error: "New password must be at least 6 characters long." });
      }
      const valid = await verifyAdminPassword(currentPassword);
      if (!valid) {
        return res.status(401).json({ error: "Current password is incorrect." });
      }
      await changeAdminPassword(String(newPassword));
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: err.message || "Failed to update password." });
    }
  });

  // File Uploads (images / resume PDF)
  app.post("/api/upload", requireAdmin, async (req, res) => {
    try {
      const { filename, mimeType, dataBase64 } = req.body || {};
      const result = await saveUploadedFile({ filename, mimeType, dataBase64 });
      res.json(result);
    } catch (err) {
      res.status(400).json({ error: err.message || "File upload failed." });
    }
  });

  // Dedicated Resume PDF Manager API (Add / Update / Delete / Download)
  app.get("/api/resume", requireAdmin, async (_req, res) => {
    try {
      const info = await getResumeInfo();
      res.json(info);
    } catch (err) {
      res.status(500).json({ error: err.message || "Failed to load resume info." });
    }
  });

  app.post("/api/resume", requireAdmin, async (req, res) => {
    try {
      const { filename, mimeType, dataBase64 } = req.body || {};
      const result = await uploadOrReplaceResume({ filename, mimeType, dataBase64 });
      res.json(result);
    } catch (err) {
      res.status(400).json({ error: err.message || "Failed to upload resume PDF." });
    }
  });

  app.delete("/api/resume", requireAdmin, async (_req, res) => {
    try {
      const result = await deleteResumeFile();
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message || "Failed to delete resume PDF." });
    }
  });

  app.get("/api/resume/download", async (_req, res) => {
    try {
      const target = await getResumeDownloadTarget();
      if (!target.url) {
        return res.status(404).json({ error: "No resume PDF uploaded yet." });
      }
      if (!target.localPath) {
        return res.redirect(target.url);
      }
      if (!fs.existsSync(target.localPath)) {
        return res.status(404).json({ error: "Resume file not found on server." });
      }
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${target.downloadName}"`
      );
      return res.sendFile(path.basename(target.localPath), { root: UPLOADS_DIR });
    } catch (err) {
      res.status(500).json({ error: err.message || "Failed to download resume." });
    }
  });

  // Contact Messages
  app.post("/api/messages", async (req, res) => {
    try {
      const { name, email, subject, budget, message } = req.body || {};
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
      }
      const created = await addMessage({ name, email, subject, budget, message });
      res.status(201).json(created);
    } catch (err) {
      res.status(500).json({ error: err.message || "Failed to send message." });
    }
  });

  app.get("/api/messages", requireAdmin, async (_req, res) => {
    try {
      const messages = await getMessages();
      res.json(messages);
    } catch (err) {
      res.status(500).json({ error: err.message || "Failed to load messages." });
    }
  });

  app.patch("/api/messages/:id", requireAdmin, async (req, res) => {
    try {
      const updated = await updateMessage(req.params.id, req.body || {});
      if (!updated) return res.status(404).json({ error: "Message not found." });
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err.message || "Failed to update message." });
    }
  });

  app.delete("/api/messages/:id", requireAdmin, async (req, res) => {
    try {
      const ok = await deleteMessage(req.params.id);
      if (!ok) return res.status(404).json({ error: "Message not found." });
      res.json({ deleted: true });
    } catch (err) {
      res.status(500).json({ error: err.message || "Failed to delete message." });
    }
  });

  // Analytics
  app.get("/api/analytics", requireAdmin, async (_req, res) => {
    try {
      const analytics = await getAnalytics();
      res.json(analytics);
    } catch (err) {
      res.status(500).json({ error: err.message || "Failed to load analytics." });
    }
  });

  app.post("/api/analytics/event", async (req, res) => {
    try {
      const { type, projectTitle } = req.body || {};
      if (!["page_view", "project_click", "resume_download"].includes(type)) {
        return res.status(400).json({ error: "Unknown analytics event type." });
      }
      await recordAnalyticsEvent(type, { projectTitle });
      res.json({ ok: true });
    } catch {
      res.json({ ok: false });
    }
  });

  // Frontend serving (Vite middleware in dev, static dist/ in prod)
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(ROOT_DIR, "dist");
    app.use(express.static(distDir));
    app.use((req, res, next) => {
      if (
        req.method === "GET" &&
        !req.path.startsWith("/api/") &&
        !req.path.startsWith("/uploads/")
      ) {
        return res.sendFile("index.html", { root: distDir });
      }
      return next();
    });
  }

  return app;
}

createApp().then((app) => {
  app.listen(PORT, HOST, () => {
    const displayHost = HOST === "0.0.0.0" ? "localhost" : HOST;
    console.log(
      `\n  Portfolio Studio running at http://${displayHost}:${PORT} (${isProd ? "production" : "development"})`
    );
    console.log(
      `  Admin Dashboard: http://${displayHost}:${PORT}/admin (set ADMIN_PASSWORD env var in production)\n`
    );
  });
});
