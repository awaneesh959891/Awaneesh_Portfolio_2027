import React, { useState } from "react";
import {
  Mail,
  MailOpen,
  Star,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  KeyRound,
  Reply,
  CheckCircle2,
} from "lucide-react";
import type { ContactMessage, PortfolioData } from "@/types/portfolio";
import { Field, SectionCard } from "@/components/admin/AdminFields";
import { portfolioApi } from "@/lib/api";

export function MessagesInboxTab({
  messages,
  onMessagesChange,
}: {
  messages: ContactMessage[];
  onMessagesChange: (next: ContactMessage[]) => void;
}) {
  const [filter, setFilter] = useState<"all" | "unread" | "starred">("all");
  const [selectedId, setSelectedId] = useState<string | null>(messages[0]?.id || null);

  const visible = messages.filter((m) => {
    if (filter === "unread") return !m.read;
    if (filter === "starred") return m.starred;
    return true;
  });

  const selected = visible.find((m) => m.id === selectedId) || visible[0] || null;

  const patchMsg = async (id: string, patch: { read?: boolean; starred?: boolean }) => {
    const updated = await portfolioApi.updateMessage(id, patch);
    onMessagesChange(messages.map((m) => (m.id === id ? updated : m)));
  };

  const removeMsg = async (id: string) => {
    await portfolioApi.deleteMessage(id);
    const next = messages.filter((m) => m.id !== id);
    onMessagesChange(next);
    if (selectedId === id) setSelectedId(next[0]?.id || null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {(["all", "unread", "starred"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold border capitalize cursor-pointer"
              style={{
                background:
                  filter === tab ? "rgba(var(--accent-primary-rgb), 0.16)" : "var(--bg-surface)",
                borderColor:
                  filter === tab ? "var(--accent-primary)" : "var(--border-subtle)",
                color: filter === tab ? "var(--accent-primary)" : "var(--text-secondary)",
              }}
            >
              {tab}
              {tab === "unread" && ` (${messages.filter((m) => !m.read).length})`}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono-code" style={{ color: "var(--text-muted)" }}>
          {messages.length} total submissions
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
          {visible.map((m) => {
            const active = selected?.id === m.id;
            return (
              <div
                key={m.id}
                onClick={() => {
                  setSelectedId(m.id);
                  if (!m.read) patchMsg(m.id, { read: true });
                }}
                className="p-4 rounded-xl border cursor-pointer transition-all"
                style={{
                  background: active ? "var(--bg-glass-hover)" : "var(--bg-surface)",
                  borderColor: active ? "var(--accent-primary)" : "var(--border-subtle)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {!m.read && (
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ background: "var(--accent-primary)" }}
                      />
                    )}
                    <p className="text-sm font-semibold truncate">{m.name}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {m.starred && <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />}
                    <span className="text-[11px] font-mono-code" style={{ color: "var(--text-muted)" }}>
                      {new Date(m.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <p className="text-xs font-medium mt-1 truncate">{m.subject}</p>
                <p className="text-xs mt-1 line-clamp-2" style={{ color: "var(--text-secondary)" }}>
                  {m.message}
                </p>
              </div>
            );
          })}
          {visible.length === 0 && (
            <div
              className="p-8 rounded-2xl border text-center text-sm"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-muted)",
              }}
            >
              No messages in this view.
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          {selected ? (
            <div
              className="rounded-2xl border p-6 space-y-5"
              style={{
                background: "var(--bg-glass)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-xl font-bold">{selected.subject}</h3>
                    {selected.budget && (
                      <span
                        className="px-2.5 py-0.5 rounded-full text-xs font-mono-code"
                        style={{
                          background: "rgba(var(--accent-primary-rgb), 0.14)",
                          color: "var(--accent-primary)",
                        }}
                      >
                        {selected.budget}
                      </span>
                    )}
                  </div>
                  <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
                    From <strong style={{ color: "var(--text-primary)" }}>{selected.name}</strong> &lt;{selected.email}&gt;
                  </p>
                  <p className="text-xs font-mono-code mt-1" style={{ color: "var(--text-muted)" }}>
                    {new Date(selected.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => patchMsg(selected.id, { starred: !selected.starred })}
                    title="Toggle star"
                    className="w-9 h-9 rounded-lg border flex items-center justify-center cursor-pointer"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <Star
                      className={`w-4 h-4 ${
                        selected.starred ? "fill-amber-400 text-amber-400" : ""
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => patchMsg(selected.id, { read: !selected.read })}
                    title={selected.read ? "Mark unread" : "Mark read"}
                    className="w-9 h-9 rounded-lg border flex items-center justify-center cursor-pointer"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    {selected.read ? <Mail className="w-4 h-4" /> : <MailOpen className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeMsg(selected.id)}
                    title="Delete message"
                    className="w-9 h-9 rounded-lg border flex items-center justify-center text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                className="p-5 rounded-xl border text-sm leading-relaxed whitespace-pre-wrap"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                {selected.message}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`}
                  className="theme-btn-primary px-4 py-2.5 text-sm font-semibold inline-flex items-center gap-2"
                >
                  <Reply className="w-4 h-4" /> Reply via Email
                </a>
              </div>
            </div>
          ) : (
            <div
              className="rounded-2xl border p-12 text-center text-sm"
              style={{
                background: "var(--bg-glass)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-muted)",
              }}
            >
              Select a message to read its full contents.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function BackupSecurityTab({
  data,
  onImportData,
  onResetServer,
  onNotify,
}: {
  data: PortfolioData;
  onImportData: (imported: PortfolioData) => void;
  onResetServer: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPwd, setSavingPwd] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify("Portfolio JSON backup downloaded.");
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as PortfolioData;
      if (!parsed.hero || !parsed.theme || !parsed.sections) {
        throw new Error("Invalid portfolio JSON structure.");
      }
      onImportData(parsed);
      onNotify("Backup imported into draft. Click 'Save Changes' to publish.");
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Failed to import JSON.", true);
    } finally {
      e.target.value = "";
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      onNotify("New password must be at least 6 characters.", true);
      return;
    }
    if (newPassword !== confirmPassword) {
      onNotify("New passwords do not match.", true);
      return;
    }
    setSavingPwd(true);
    try {
      await portfolioApi.changePassword(currentPassword, newPassword);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      onNotify("Admin password updated successfully.");
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Failed to change password.", true);
    } finally {
      setSavingPwd(false);
    }
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Backup, Export & Restore"
        description="Download your entire site configuration as portable JSON or restore from a previous backup."
      >
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={exportJson}
            className="theme-btn-primary px-4 py-2.5 text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Export portfolio.json
          </button>

          <label className="theme-btn-secondary px-4 py-2.5 text-sm font-semibold inline-flex items-center gap-2 cursor-pointer">
            <Upload className="w-4 h-4" /> Import JSON Backup
            <input
              type="file"
              accept="application/json"
              onChange={handleImport}
              className="hidden"
            />
          </label>
        </div>

        <div
          className="pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div>
            <h4 className="text-sm font-semibold text-rose-400">Reset to Factory Demo Data</h4>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              Replaces your current portfolio content and theme with the original starter template.
            </p>
          </div>
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  await onResetServer();
                  setConfirmReset(false);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="theme-btn-secondary px-3 py-2 text-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="px-4 py-2 rounded-xl border border-rose-500/40 text-rose-400 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-rose-500/10 cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Defaults
            </button>
          )}
        </div>
      </SectionCard>

      <SectionCard
        title="Admin Password & Security"
        description="Update the password protecting your Admin Dashboard and write APIs (stored securely using salted scrypt hashing)."
      >
        <form onSubmit={handlePasswordChange} className="max-w-md space-y-4">
          <Field label="Current Password">
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="New Password (min 6 characters)">
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Confirm New Password">
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="admin-input"
            />
          </Field>
          <button
            type="submit"
            disabled={savingPwd}
            className="theme-btn-primary px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <KeyRound className="w-4 h-4" />
            {savingPwd ? "Updating..." : "Update Admin Password"}
          </button>
        </form>
        <p className="text-xs flex items-center gap-1.5" style={{ color: "var(--text-muted)" }}>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          Sessions use HttpOnly HMAC-SHA256 signed cookies valid for 7 days.
        </p>
      </SectionCard>
    </div>
  );
}
