import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, "..");
const STORAGE_ROOT = process.env.STORAGE_DIR
  ? path.resolve(process.env.STORAGE_DIR)
  : ROOT_DIR;
export const DATA_DIR = path.join(STORAGE_ROOT, "data");
export const UPLOADS_DIR = path.join(STORAGE_ROOT, "uploads");

const PORTFOLIO_PATH = path.join(DATA_DIR, "portfolio.json");
const MESSAGES_PATH = path.join(DATA_DIR, "messages.json");
const ANALYTICS_PATH = path.join(DATA_DIR, "analytics.json");
const AUTH_PATH = path.join(DATA_DIR, "auth.json");
const DEFAULT_PORTFOLIO_PATH = path.join(ROOT_DIR, "src", "data", "defaultPortfolio.json");

async function ensureDirs() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

async function atomicWriteJson(filePath, data) {
  await ensureDirs();
  const content = JSON.stringify(data, null, 2);
  const tmpPath = `${filePath}.${crypto.randomBytes(6).toString("hex")}.tmp`;
  await fs.writeFile(tmpPath, content, "utf8");
  try {
    await fs.rename(tmpPath, filePath);
  } catch {
    await fs.writeFile(filePath, content, "utf8");
    await fs.rm(tmpPath, { force: true }).catch(() => {});
  }
}

async function readJsonOrDefault(filePath, createDefault) {
  await ensureDirs();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    const fallback = await createDefault();
    await atomicWriteJson(filePath, fallback);
    return fallback;
  }
}

export async function loadDefaultPortfolio() {
  const raw = await fs.readFile(DEFAULT_PORTFOLIO_PATH, "utf8");
  return JSON.parse(raw);
}

export async function getPortfolio() {
  return readJsonOrDefault(PORTFOLIO_PATH, async () => {
    const seed = await loadDefaultPortfolio();
    return { ...seed, updatedAt: new Date().toISOString() };
  });
}

export async function savePortfolio(nextData) {
  const payload = {
    ...nextData,
    updatedAt: new Date().toISOString(),
  };
  await atomicWriteJson(PORTFOLIO_PATH, payload);
  return payload;
}

export async function resetPortfolio() {
  const seed = await loadDefaultPortfolio();
  const payload = { ...seed, updatedAt: new Date().toISOString() };
  await atomicWriteJson(PORTFOLIO_PATH, payload);
  return payload;
}

function createInitialMessages() {
  const now = Date.now();
  return [
    {
      id: "msg-welcome-1",
      name: "Portfolio Studio",
      email: "awaneesh497@gmail.com",
      subject: "Welcome to Your Live Admin Inbox",
      budget: "System Notice",
      message:
        "Hi Awaneesh! Your portfolio is live with all of your resume details, Wipro enterprise work, BITS Pilani M.Tech, and Google Cloud certifications. Any messages visitors submit through your Contact form will land right here.",
      createdAt: new Date(now - 1000 * 60 * 30).toISOString(),
      read: false,
      starred: true,
    },
  ];
}

export async function getMessages() {
  return readJsonOrDefault(MESSAGES_PATH, async () => createInitialMessages());
}

export async function addMessage({ name, email, subject, budget, message }) {
  const messages = await getMessages();
  const newMsg = {
    id: `msg-${crypto.randomBytes(6).toString("hex")}`,
    name: String(name || "").trim().slice(0, 120),
    email: String(email || "").trim().slice(0, 160),
    subject: String(subject || "Portfolio Inquiry").trim().slice(0, 180),
    budget: budget ? String(budget).trim().slice(0, 80) : "",
    message: String(message || "").trim().slice(0, 4000),
    createdAt: new Date().toISOString(),
    read: false,
    starred: false,
  };
  const next = [newMsg, ...messages];
  await atomicWriteJson(MESSAGES_PATH, next);
  return newMsg;
}

export async function updateMessage(id, patch) {
  const messages = await getMessages();
  let updated = null;
  const next = messages.map((m) => {
    if (m.id !== id) return m;
    updated = {
      ...m,
      read: typeof patch.read === "boolean" ? patch.read : m.read,
      starred: typeof patch.starred === "boolean" ? patch.starred : m.starred,
    };
    return updated;
  });
  if (!updated) return null;
  await atomicWriteJson(MESSAGES_PATH, next);
  return updated;
}

export async function deleteMessage(id) {
  const messages = await getMessages();
  const next = messages.filter((m) => m.id !== id);
  if (next.length === messages.length) return false;
  await atomicWriteJson(MESSAGES_PATH, next);
  return true;
}

function getDateKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() - offsetDays);
  return d.toISOString().slice(0, 10);
}

function createInitialAnalytics() {
  const baseViews = [42, 58, 51, 74, 68, 92, 85];
  const baseClicks = [11, 16, 14, 24, 19, 31, 27];
  const daily = baseViews.map((views, i) => ({
    date: getDateKey(6 - i),
    views,
    projectClicks: baseClicks[i],
  }));
  return {
    totalViews: daily.reduce((sum, d) => sum + d.views, 0),
    projectClicks: daily.reduce((sum, d) => sum + d.projectClicks, 0),
    resumeDownloads: 38,
    daily,
    topProjects: {
      "Enterprise Workflow & Automation Suite": 64,
      "HR Automation & UKG SaaS Integration": 49,
      "Goods Transfer & Logistics API Hub (DHL / DTDC)": 41,
      "API Performance & SAST/DAST Security Hardening": 32,
    },
  };
}

export async function getAnalytics() {
  return readJsonOrDefault(ANALYTICS_PATH, async () => createInitialAnalytics());
}

export async function recordAnalyticsEvent(type, meta = {}) {
  const analytics = await getAnalytics();
  const today = getDateKey(0);
  let todayRow = analytics.daily.find((d) => d.date === today);
  if (!todayRow) {
    todayRow = { date: today, views: 0, projectClicks: 0 };
    analytics.daily.push(todayRow);
    analytics.daily = analytics.daily.slice(-14);
  }

  if (type === "page_view") {
    analytics.totalViews += 1;
    todayRow.views += 1;
  } else if (type === "project_click") {
    analytics.projectClicks += 1;
    todayRow.projectClicks += 1;
    const title = String(meta.projectTitle || "").trim().slice(0, 120);
    if (title) {
      analytics.topProjects[title] = (analytics.topProjects[title] || 0) + 1;
    }
  } else if (type === "resume_download") {
    analytics.resumeDownloads += 1;
  }

  await atomicWriteJson(ANALYTICS_PATH, analytics);
  return analytics;
}

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

export async function getAuthRecord() {
  return readJsonOrDefault(AUTH_PATH, async () => {
    const defaultPwd = process.env.ADMIN_PASSWORD || "admin123";
    const salt = crypto.randomBytes(16).toString("hex");
    return {
      salt,
      passwordHash: hashPassword(defaultPwd, salt),
      sessionSecret: crypto.randomBytes(32).toString("hex"),
      updatedAt: new Date().toISOString(),
    };
  });
}

export async function verifyAdminPassword(password) {
  const auth = await getAuthRecord();
  const derived = Buffer.from(hashPassword(String(password || ""), auth.salt), "hex");
  const stored = Buffer.from(auth.passwordHash, "hex");
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

export async function changeAdminPassword(newPassword) {
  const auth = await getAuthRecord();
  const salt = crypto.randomBytes(16).toString("hex");
  const next = {
    ...auth,
    salt,
    passwordHash: hashPassword(newPassword, salt),
    updatedAt: new Date().toISOString(),
  };
  await atomicWriteJson(AUTH_PATH, next);
  return true;
}

const ALLOWED_MIME_EXT = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/svg+xml": ".svg",
  "application/pdf": ".pdf",
};

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

export async function saveUploadedFile({ filename, mimeType, dataBase64 }) {
  await ensureDirs();
  const ext = ALLOWED_MIME_EXT[String(mimeType || "").toLowerCase()];
  if (!ext) {
    throw new Error("Unsupported file type. Allowed: PNG, JPG, WEBP, GIF, SVG, PDF.");
  }

  const cleanBase64 = String(dataBase64 || "").replace(/^data:[^;]+;base64,/, "");
  const buffer = Buffer.from(cleanBase64, "base64");
  if (!buffer.length) {
    throw new Error("Empty file payload.");
  }
  if (buffer.length > MAX_UPLOAD_BYTES) {
    throw new Error("File exceeds maximum size of 8 MB.");
  }

  const baseName = path
    .basename(String(filename || "asset"), path.extname(String(filename || "")))
    .replace(/[^a-zA-Z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 40) || "asset";

  const finalName = `${baseName}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
  const targetPath = path.join(UPLOADS_DIR, finalName);
  await fs.writeFile(targetPath, buffer);

  return {
    url: `/uploads/${finalName}`,
    filename: finalName,
    size: buffer.length,
    mimeType,
  };
}

function resolveLocalUploadPath(urlPath) {
  if (!urlPath || typeof urlPath !== "string" || !urlPath.startsWith("/uploads/")) {
    return null;
  }
  const filename = path.basename(urlPath);
  if (!filename || filename === "." || filename === "..") return null;
  const fullPath = path.resolve(UPLOADS_DIR, filename);
  if (!fullPath.startsWith(path.resolve(UPLOADS_DIR) + path.sep)) return null;
  return { filename, fullPath };
}

export async function getResumeInfo() {
  const portfolio = await getPortfolio();
  const url = portfolio?.about?.resumeUrl || "";
  if (!url) {
    return { exists: false, url: "", isLocal: false };
  }

  const local = resolveLocalUploadPath(url);
  if (!local) {
    return {
      exists: true,
      url,
      isLocal: false,
      filename: url.split("/").pop() || "resume.pdf",
      size: null,
      uploadedAt: portfolio.updatedAt,
    };
  }

  try {
    const stat = await fs.stat(local.fullPath);
    return {
      exists: true,
      url,
      isLocal: true,
      filename: local.filename,
      size: stat.size,
      uploadedAt: stat.mtime.toISOString(),
    };
  } catch {
    return { exists: false, url, isLocal: true, missingOnDisk: true };
  }
}

export async function uploadOrReplaceResume({ filename, mimeType, dataBase64 }) {
  await ensureDirs();
  const lowerMime = String(mimeType || "").toLowerCase();
  const lowerName = String(filename || "").toLowerCase();
  if (lowerMime !== "application/pdf" && !lowerName.endsWith(".pdf")) {
    throw new Error("Only PDF files (.pdf) are allowed for the resume.");
  }

  const cleanBase64 = String(dataBase64 || "").replace(/^data:[^;]+;base64,/, "");
  const buffer = Buffer.from(cleanBase64, "base64");
  if (!buffer.length) {
    throw new Error("Uploaded PDF is empty.");
  }
  if (buffer.length > 10 * 1024 * 1024) {
    throw new Error("Resume PDF exceeds maximum size of 10 MB.");
  }
  if (buffer.subarray(0, 5).toString("ascii") !== "%PDF-") {
    throw new Error("File does not appear to be a valid PDF document.");
  }

  const portfolio = await getPortfolio();
  const prevLocal = resolveLocalUploadPath(portfolio?.about?.resumeUrl || "");

  const baseName =
    path
      .basename(String(filename || "resume"), path.extname(String(filename || "")))
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 40) || "resume";

  const finalName = `${baseName}-${Date.now()}-${crypto.randomBytes(3).toString("hex")}.pdf`;
  const targetPath = path.join(UPLOADS_DIR, finalName);
  await fs.writeFile(targetPath, buffer);

  // Remove previous local PDF if replacing
  if (prevLocal) {
    await fs.rm(prevLocal.fullPath, { force: true }).catch(() => {});
  }

  const updatedPortfolio = await savePortfolio({
    ...portfolio,
    about: {
      ...portfolio.about,
      resumeUrl: `/uploads/${finalName}`,
    },
  });

  return {
    portfolio: updatedPortfolio,
    file: {
      exists: true,
      isLocal: true,
      url: `/uploads/${finalName}`,
      filename: finalName,
      size: buffer.length,
      uploadedAt: new Date().toISOString(),
    },
  };
}

export async function deleteResumeFile() {
  const portfolio = await getPortfolio();
  const prevLocal = resolveLocalUploadPath(portfolio?.about?.resumeUrl || "");
  if (prevLocal) {
    await fs.rm(prevLocal.fullPath, { force: true }).catch(() => {});
  }

  const updatedPortfolio = await savePortfolio({
    ...portfolio,
    about: {
      ...portfolio.about,
      resumeUrl: "",
    },
  });

  return { portfolio: updatedPortfolio, deleted: true };
}

export async function getResumeDownloadTarget() {
  const portfolio = await getPortfolio();
  const url = portfolio?.about?.resumeUrl || "";
  const local = resolveLocalUploadPath(url);
  const safePerson =
    String(portfolio?.hero?.name || "Resume")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "Resume";
  const downloadName = `${safePerson}-Resume.pdf`;

  if (!local) {
    return { url, localPath: null, downloadName };
  }
  return { url, localPath: local.fullPath, downloadName };
}
