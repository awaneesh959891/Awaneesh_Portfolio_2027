import type {
  PortfolioData,
  ContactMessage,
  AnalyticsData,
} from "@/types/portfolio";

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const portfolioApi = {
  getPortfolio: () => apiFetch<PortfolioData>("/api/portfolio"),
  savePortfolio: (data: PortfolioData) =>
    apiFetch<PortfolioData>("/api/portfolio", {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  resetPortfolio: () =>
    apiFetch<PortfolioData>("/api/portfolio/reset", {
      method: "POST",
    }),

  getSession: () => apiFetch<{ authenticated: boolean }>("/api/auth/session"),
  login: (password: string) =>
    apiFetch<{ authenticated: boolean }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ password }),
    }),
  logout: () =>
    apiFetch<{ authenticated: boolean }>("/api/auth/logout", {
      method: "POST",
    }),
  changePassword: (currentPassword: string, newPassword: string) =>
    apiFetch<{ ok: boolean }>("/api/auth/password", {
      method: "PUT",
      body: JSON.stringify({ currentPassword, newPassword }),
    }),

  uploadFile: async (file: File): Promise<{ url: string; filename: string; size: number }> => {
    const dataBase64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("Failed to read file."));
      reader.readAsDataURL(file);
    });
    return apiFetch("/api/upload", {
      method: "POST",
      body: JSON.stringify({
        filename: file.name,
        mimeType: file.type,
        dataBase64,
      }),
    });
  },

  getResumeInfo: () =>
    apiFetch<{
      exists: boolean;
      url: string;
      isLocal: boolean;
      filename?: string;
      size?: number | null;
      uploadedAt?: string;
      missingOnDisk?: boolean;
    }>("/api/resume"),

  uploadResumePdf: async (
    file: File
  ): Promise<{
    portfolio: PortfolioData;
    file: {
      exists: boolean;
      isLocal: boolean;
      url: string;
      filename: string;
      size: number;
      uploadedAt: string;
    };
  }> => {
    const dataBase64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("Failed to read PDF file."));
      reader.readAsDataURL(file);
    });

    const res = await fetch("/api/resume", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        filename: file.name,
        mimeType: file.type || "application/pdf",
        dataBase64,
      }),
    });

    // Fallback for already-running server before restart: use /api/upload + PUT /api/portfolio
    if (res.status === 404) {
      const uploaded = await apiFetch<{ url: string; filename: string; size: number }>(
        "/api/upload",
        {
          method: "POST",
          body: JSON.stringify({
            filename: file.name,
            mimeType: file.type || "application/pdf",
            dataBase64,
          }),
        }
      );
      const current = await apiFetch<PortfolioData>("/api/portfolio");
      const saved = await apiFetch<PortfolioData>("/api/portfolio", {
        method: "PUT",
        body: JSON.stringify({
          ...current,
          about: { ...current.about, resumeUrl: uploaded.url },
        }),
      });
      return {
        portfolio: saved,
        file: {
          exists: true,
          isLocal: true,
          url: uploaded.url,
          filename: uploaded.filename,
          size: uploaded.size,
          uploadedAt: new Date().toISOString(),
        },
      };
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  },

  deleteResumePdf: async (): Promise<{ portfolio: PortfolioData; deleted: boolean }> => {
    const res = await fetch("/api/resume", {
      method: "DELETE",
      credentials: "include",
    });

    if (res.status === 404) {
      const current = await apiFetch<PortfolioData>("/api/portfolio");
      const saved = await apiFetch<PortfolioData>("/api/portfolio", {
        method: "PUT",
        body: JSON.stringify({
          ...current,
          about: { ...current.about, resumeUrl: "" },
        }),
      });
      return { portfolio: saved, deleted: true };
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  },

  sendMessage: (payload: {
    name: string;
    email: string;
    subject: string;
    budget?: string;
    message: string;
  }) =>
    apiFetch<ContactMessage>("/api/messages", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getMessages: () => apiFetch<ContactMessage[]>("/api/messages"),
  updateMessage: (id: string, patch: { read?: boolean; starred?: boolean }) =>
    apiFetch<ContactMessage>(`/api/messages/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(patch),
    }),
  deleteMessage: (id: string) =>
    apiFetch<{ deleted: boolean }>(`/api/messages/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),

  getAnalytics: () => apiFetch<AnalyticsData>("/api/analytics"),
  trackEvent: (type: "page_view" | "project_click" | "resume_download", projectTitle?: string) => {
    fetch("/api/analytics/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, projectTitle }),
    }).catch(() => {});
  },
};
