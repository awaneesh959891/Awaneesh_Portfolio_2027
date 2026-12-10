import React, { useState } from "react";
import { Upload, Plus, Trash2, Loader2, ExternalLink, Image as ImageIcon, FileText } from "lucide-react";
import { portfolioApi } from "@/lib/api";
import type { SectionHeadingCopy } from "@/types/portfolio";

export function SectionCard({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-2xl border p-5 sm:p-6 space-y-5"
      style={{
        background: "var(--bg-glass)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-base sm:text-lg">{title}</h3>
          {description && (
            <p className="text-xs sm:text-sm mt-0.5" style={{ color: "var(--text-secondary)" }}>
              {description}
            </p>
          )}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
        {label}
      </label>
      {children}
      {hint && (
        <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
          {hint}
        </p>
      )}
    </div>
  );
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (val: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <label className="flex items-center justify-between gap-4 cursor-pointer py-1.5">
      <div>
        <span className="text-sm font-medium block">{label}</span>
        {description && (
          <span className="text-xs block" style={{ color: "var(--text-muted)" }}>
            {description}
          </span>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="relative w-11 h-6 rounded-full transition-colors shrink-0 cursor-pointer"
        style={{
          background: checked ? "var(--accent-primary)" : "var(--border-strong)",
        }}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </label>
  );
}

export function StringListEditor({
  items,
  onChange,
  placeholder = "Add item...",
  addLabel = "Add Item",
}: {
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  addLabel?: string;
}) {
  const [draft, setDraft] = useState("");

  const add = () => {
    const val = draft.trim();
    if (!val) return;
    onChange([...items, val]);
    setDraft("");
  };

  return (
    <div className="space-y-2.5">
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const next = [...items];
                next[idx] = e.target.value;
                onChange(next);
              }}
              className="admin-input"
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              aria-label="Remove item"
              className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          placeholder={placeholder}
          className="admin-input"
        />
        <button
          type="button"
          onClick={add}
          className="theme-btn-secondary px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> {addLabel}
        </button>
      </div>
    </div>
  );
}

export function FileUploadInput({
  value,
  onChange,
  accept = "image/*",
  label,
  hint,
  isPdf = false,
}: {
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  label: string;
  hint?: string;
  isPdf?: boolean;
}) {
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr("");
    setUploading(true);
    try {
      const res = await portfolioApi.uploadFile(file);
      onChange(res.url);
    } catch (error) {
      setErr(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <Field label={label} hint={hint}>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isPdf ? "/uploads/resume.pdf or https://..." : "/uploads/image.png or https://..."}
          className="admin-input flex-1"
        />
        <label className="theme-btn-secondary px-3.5 py-2 text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer">
          {uploading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading...
            </>
          ) : (
            <>
              <Upload className="w-3.5 h-3.5" /> Upload {isPdf ? "PDF" : "Image"}
            </>
          )}
          <input
            type="file"
            accept={accept}
            onChange={handleFile}
            className="hidden"
            disabled={uploading}
          />
        </label>
      </div>

      {err && <p className="text-xs text-rose-400 mt-1">{err}</p>}

      {value && (
        <div
          className="mt-2 p-2.5 rounded-xl border flex items-center justify-between gap-3"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {isPdf ? (
              <FileText className="w-5 h-5 shrink-0" style={{ color: "var(--accent-primary)" }} />
            ) : (
              <img
                src={value}
                alt="Preview"
                className="w-10 h-10 rounded-lg object-cover border shrink-0"
                style={{ borderColor: "var(--border-subtle)" }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            )}
            <span className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>
              {value}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={value}
              target="_blank"
              rel="noreferrer"
              className="text-xs inline-flex items-center gap-1 hover:underline"
              style={{ color: "var(--accent-primary)" }}
            >
              <ExternalLink className="w-3.5 h-3.5" /> Open
            </a>
            <button
              type="button"
              onClick={() => onChange("")}
              className="text-xs text-rose-400 hover:underline cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      )}
      {!value && !isPdf && (
        <p className="text-[11px] inline-flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
          <ImageIcon className="w-3 h-3" /> Leave blank to use the stylized dynamic visual fallback.
        </p>
      )}
    </Field>
  );
}

export function SectionHeadingEditor({
  value,
  onChange,
  sectionName,
}: {
  value: SectionHeadingCopy;
  onChange: (next: SectionHeadingCopy) => void;
  sectionName: string;
}) {
  return (
    <SectionCard
      title={`${sectionName} Section Copy`}
      description="Customize the eyebrow label, main heading, and subheading shown on your public portfolio."
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Eyebrow Label">
          <input
            type="text"
            value={value.eyebrow}
            onChange={(e) => onChange({ ...value, eyebrow: e.target.value })}
            className="admin-input"
          />
        </Field>
        <Field label="Main Heading">
          <input
            type="text"
            value={value.heading}
            onChange={(e) => onChange({ ...value, heading: e.target.value })}
            className="admin-input"
          />
        </Field>
      </div>
      <Field label="Subheading">
        <textarea
          rows={2}
          value={value.subheading}
          onChange={(e) => onChange({ ...value, subheading: e.target.value })}
          className="admin-input"
        />
      </Field>
    </SectionCard>
  );
}
