import React, { useEffect, useRef, useState } from "react";
import {
  FileText,
  Upload,
  RefreshCw,
  Trash2,
  Download,
  ExternalLink,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Eye,
} from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { portfolioApi } from "@/lib/api";
import { Field, SectionCard } from "@/components/admin/AdminFields";

interface ResumeInfo {
  exists: boolean;
  url: string;
  isLocal: boolean;
  filename?: string;
  size?: number | null;
  uploadedAt?: string;
  missingOnDisk?: boolean;
}

function formatBytes(bytes?: number | null) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ResumeManagerTab({
  data,
  onChange,
  onLivePortfolioSync,
  onNotify,
}: {
  data: PortfolioData;
  onChange: (next: PortfolioData) => void;
  onLivePortfolioSync: (saved: PortfolioData) => void;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [info, setInfo] = useState<ResumeInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadInfo = async () => {
    try {
      const res = await portfolioApi.getResumeInfo();
      setInfo(res);
    } catch {
      setInfo({ exists: Boolean(data.about.resumeUrl), url: data.about.resumeUrl, isLocal: false });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInfo();
  }, []);

  const processPdfFile = async (file: File) => {
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      onNotify("Please select a valid PDF file (.pdf).", true);
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      onNotify("PDF file exceeds the 10 MB limit.", true);
      return;
    }

    setUploading(true);
    try {
      const isReplace = Boolean(info?.exists);
      const res = await portfolioApi.uploadResumePdf(file);
      setInfo(res.file);
      onLivePortfolioSync(res.portfolio);
      setConfirmDelete(false);
      onNotify(
        isReplace
          ? "Resume PDF updated and published live!"
          : "Resume PDF uploaded and published live!"
      );
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Failed to upload PDF.", true);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processPdfFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processPdfFile(file);
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await portfolioApi.deleteResumePdf();
      setInfo({ exists: false, url: "", isLocal: false });
      onLivePortfolioSync(res.portfolio);
      setConfirmDelete(false);
      onNotify("Resume PDF deleted from server and removed from live site.");
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Failed to delete resume.", true);
    } finally {
      setDeleting(false);
    }
  };

  const activeUrl = info?.url || data.about.resumeUrl;
  const hasResume = Boolean(info?.exists && activeUrl);

  return (
    <div className="space-y-6">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Active Status & Primary Actions */}
      <SectionCard
        title="PDF Resume Manager"
        description="Add, replace/update, preview, or delete your PDF resume. Changes publish immediately to the Hero and About download buttons."
      >
        {loading ? (
          <div className="py-10 flex items-center justify-center">
            <Loader2 className="w-6 h-6 animate-spin" style={{ color: "var(--accent-primary)" }} />
          </div>
        ) : (
          <div className="space-y-5">
            {/* Current Status Card */}
            <div
              className="p-5 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4"
              style={{
                background: "var(--bg-surface)",
                borderColor: hasResume
                  ? "rgba(var(--accent-primary-rgb), 0.35)"
                  : "var(--border-subtle)",
              }}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{
                    background: hasResume
                      ? "rgba(var(--accent-primary-rgb), 0.16)"
                      : "var(--bg-glass)",
                    color: hasResume ? "var(--accent-primary)" : "var(--text-muted)",
                  }}
                >
                  <FileText className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-display font-bold text-base truncate">
                      {hasResume ? info?.filename || "Resume.pdf" : "No PDF Resume Uploaded Yet"}
                    </h4>
                    {hasResume ? (
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono-code font-semibold"
                        style={{
                          background: "rgba(var(--accent-primary-rgb), 0.16)",
                          color: "var(--accent-primary)",
                        }}
                      >
                        <CheckCircle2 className="w-3 h-3" /> Live on Website
                      </span>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono-code"
                        style={{
                          background: "var(--bg-glass)",
                          color: "var(--text-muted)",
                        }}
                      >
                        <AlertCircle className="w-3 h-3" /> Not Set
                      </span>
                    )}
                  </div>
                  <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
                    {hasResume
                      ? [
                          info?.size ? formatBytes(info.size) : null,
                          info?.uploadedAt
                            ? `Updated ${new Date(info.uploadedAt).toLocaleString()}`
                            : null,
                          info?.isLocal ? "Stored locally on server" : "External URL",
                        ]
                          .filter(Boolean)
                          .join(" • ")
                      : "Upload your PDF resume below to activate one-click Download Resume buttons in your Hero and About sections."}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="theme-btn-primary px-4 py-2.5 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {uploading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
                    </>
                  ) : hasResume ? (
                    <>
                      <RefreshCw className="w-4 h-4" /> Update / Replace PDF
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" /> Add Resume PDF
                    </>
                  )}
                </button>

                {hasResume && (
                  <>
                    <a
                      href={activeUrl}
                      download={info?.filename || "Resume.pdf"}
                      className="theme-btn-secondary px-3.5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </a>

                    <a
                      href={activeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="theme-btn-secondary px-3.5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Open
                    </a>

                    {confirmDelete ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={deleting}
                          onClick={handleDelete}
                          className="px-3.5 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          {deleting ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="w-3.5 h-3.5" />
                          )}
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(false)}
                          className="theme-btn-secondary px-3 py-2.5 text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(true)}
                        className="px-3.5 py-2.5 rounded-xl border border-rose-500/40 text-rose-400 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Drag & Drop Upload Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              onClick={() => !uploading && fileInputRef.current?.click()}
              className="rounded-2xl border-2 border-dashed p-8 text-center transition-all cursor-pointer"
              style={{
                borderColor: dragActive
                  ? "var(--accent-primary)"
                  : "var(--border-strong)",
                background: dragActive
                  ? "rgba(var(--accent-primary-rgb), 0.1)"
                  : "var(--bg-surface)",
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center"
                style={{
                  background: "rgba(var(--accent-primary-rgb), 0.14)",
                  color: "var(--accent-primary)",
                }}
              >
                {uploading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <Upload className="w-6 h-6" />
                )}
              </div>
              <p className="font-display font-semibold text-sm sm:text-base">
                {uploading
                  ? "Uploading and publishing your PDF resume..."
                  : hasResume
                    ? "Drag & drop a new PDF here to replace your current resume"
                    : "Drag & drop your PDF resume here, or click to browse"}
              </p>
              <p className="text-xs mt-1.5" style={{ color: "var(--text-muted)" }}>
                Accepts .PDF files up to 10 MB • Old uploaded PDFs are automatically cleaned up when replaced
              </p>
            </div>
          </div>
        )}
      </SectionCard>

      {/* Live Inline PDF Preview */}
      {hasResume && (
        <SectionCard
          title="Live PDF Preview"
          description="Verify how your resume looks before sharing your portfolio link."
          action={
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className="theme-btn-secondary px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              {showPreview ? "Hide Preview" : "Show Preview"}
            </button>
          }
        >
          {showPreview && (
            <div
              className="rounded-xl overflow-hidden border"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <iframe
                key={activeUrl}
                src={activeUrl}
                title="Resume PDF Preview"
                className="w-full h-[540px] bg-white"
              />
            </div>
          )}
        </SectionCard>
      )}

      {/* Button Text & Optional External URL */}
      <SectionCard
        title="Resume Button Settings"
        description="Customize the label shown on your public portfolio buttons (click 'Save Changes' in the top bar after editing these fields)."
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Public Download Button Label">
            <input
              type="text"
              value={data.about.resumeButtonText}
              onChange={(e) =>
                onChange({
                  ...data,
                  about: { ...data.about, resumeButtonText: e.target.value },
                })
              }
              placeholder="Download Resume"
              className="admin-input"
            />
          </Field>

          <Field
            label="Resume URL (auto-filled when you upload above)"
            hint="Or paste an external Google Drive / Dropbox PDF link and click Save Changes."
          >
            <input
              type="text"
              value={data.about.resumeUrl}
              onChange={(e) =>
                onChange({
                  ...data,
                  about: { ...data.about, resumeUrl: e.target.value },
                })
              }
              placeholder="/uploads/resume.pdf or https://..."
              className="admin-input"
            />
          </Field>
        </div>
      </SectionCard>
    </div>
  );
}
