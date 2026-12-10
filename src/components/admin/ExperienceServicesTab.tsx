import { Plus, Trash2 } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import {
  Field,
  FileUploadInput,
  SectionCard,
  SectionHeadingEditor,
  StringListEditor,
} from "@/components/admin/AdminFields";
import { ICON_CHOICES } from "@/components/ui/IconMap";

export function ExperienceTab({
  data,
  onChange,
}: {
  data: PortfolioData;
  onChange: (next: PortfolioData) => void;
}) {
  const { experience, education } = data;

  return (
    <div className="space-y-6">
      <SectionHeadingEditor
        sectionName="Experience"
        value={data.sectionCopy.experience}
        onChange={(experienceCopy) =>
          onChange({
            ...data,
            sectionCopy: { ...data.sectionCopy, experience: experienceCopy },
          })
        }
      />

      <SectionCard
        title={`Work Experience (${experience.length})`}
        description="Chronological timeline entries with bullet achievements and technology stacks."
        action={
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                experience: [
                  {
                    id: `exp-${Date.now()}`,
                    role: "Software Engineer",
                    company: "Company Name",
                    location: "Remote",
                    period: "2025 — Present",
                    type: "Full-Time",
                    summary: "Summary of scope and ownership.",
                    achievements: ["Delivered major impact milestone."],
                    techStack: ["React", "TypeScript", ".NET"],
                  },
                  ...experience,
                ],
              })
            }
            className="theme-btn-primary px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Role
          </button>
        }
      >
        <div className="space-y-5">
          {experience.map((exp, idx) => (
            <div
              key={exp.id}
              className="p-5 rounded-2xl border space-y-4"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <h4 className="font-display font-bold text-base">
                  {exp.role} @ {exp.company}
                </h4>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      experience: experience.filter((e) => e.id !== exp.id),
                    })
                  }
                  className="w-8 h-8 rounded-lg border flex items-center justify-center text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                <Field label="Role / Title">
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => {
                      const next = [...experience];
                      next[idx] = { ...exp, role: e.target.value };
                      onChange({ ...data, experience: next });
                    }}
                    className="admin-input"
                  />
                </Field>
                <Field label="Company">
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => {
                      const next = [...experience];
                      next[idx] = { ...exp, company: e.target.value };
                      onChange({ ...data, experience: next });
                    }}
                    className="admin-input"
                  />
                </Field>
                <Field label="Period">
                  <input
                    type="text"
                    value={exp.period}
                    onChange={(e) => {
                      const next = [...experience];
                      next[idx] = { ...exp, period: e.target.value };
                      onChange({ ...data, experience: next });
                    }}
                    className="admin-input"
                  />
                </Field>
                <Field label="Location">
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) => {
                      const next = [...experience];
                      next[idx] = { ...exp, location: e.target.value };
                      onChange({ ...data, experience: next });
                    }}
                    className="admin-input"
                  />
                </Field>
                <Field label="Employment Type">
                  <input
                    type="text"
                    value={exp.type}
                    onChange={(e) => {
                      const next = [...experience];
                      next[idx] = { ...exp, type: e.target.value };
                      onChange({ ...data, experience: next });
                    }}
                    className="admin-input"
                  />
                </Field>
                <Field label="Tech Stack (comma separated)">
                  <input
                    type="text"
                    value={exp.techStack.join(", ")}
                    onChange={(e) => {
                      const next = [...experience];
                      next[idx] = {
                        ...exp,
                        techStack: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      onChange({ ...data, experience: next });
                    }}
                    className="admin-input"
                  />
                </Field>
              </div>

              <Field label="Role Summary">
                <textarea
                  rows={2}
                  value={exp.summary}
                  onChange={(e) => {
                    const next = [...experience];
                    next[idx] = { ...exp, summary: e.target.value };
                    onChange({ ...data, experience: next });
                  }}
                  className="admin-input"
                />
              </Field>

              <Field label="Key Achievements">
                <StringListEditor
                  items={exp.achievements}
                  onChange={(achievements) => {
                    const next = [...experience];
                    next[idx] = { ...exp, achievements };
                    onChange({ ...data, experience: next });
                  }}
                  placeholder="Add measurable achievement..."
                  addLabel="Add Bullet"
                />
              </Field>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title={`Education & Certifications (${education.length})`}
        action={
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                education: [
                  ...education,
                  {
                    id: `edu-${Date.now()}`,
                    degree: "Degree or Certification",
                    institution: "University / Issuer",
                    period: "2024",
                    details: "Honors or focus area.",
                  },
                ],
              })
            }
            className="theme-btn-secondary px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Education / Cert
          </button>
        }
      >
        <div className="grid md:grid-cols-2 gap-4">
          {education.map((edu, idx) => (
            <div
              key={edu.id}
              className="p-4 rounded-xl border space-y-3"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono-code" style={{ color: "var(--text-muted)" }}>
                  Entry #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      education: education.filter((item) => item.id !== edu.id),
                    })
                  }
                  className="text-rose-400 hover:underline text-xs cursor-pointer"
                >
                  Delete
                </button>
              </div>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => {
                  const next = [...education];
                  next[idx] = { ...edu, degree: e.target.value };
                  onChange({ ...data, education: next });
                }}
                placeholder="Degree / Certification"
                className="admin-input"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) => {
                    const next = [...education];
                    next[idx] = { ...edu, institution: e.target.value };
                    onChange({ ...data, education: next });
                  }}
                  placeholder="Institution"
                  className="admin-input"
                />
                <input
                  type="text"
                  value={edu.period}
                  onChange={(e) => {
                    const next = [...education];
                    next[idx] = { ...edu, period: e.target.value };
                    onChange({ ...data, education: next });
                  }}
                  placeholder="Period"
                  className="admin-input"
                />
              </div>
              <textarea
                rows={2}
                value={edu.details}
                onChange={(e) => {
                  const next = [...education];
                  next[idx] = { ...edu, details: e.target.value };
                  onChange({ ...data, education: next });
                }}
                placeholder="Highlights / details"
                className="admin-input"
              />
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function ServicesTestimonialsTab({
  data,
  onChange,
}: {
  data: PortfolioData;
  onChange: (next: PortfolioData) => void;
}) {
  const { services, testimonials } = data;

  return (
    <div className="space-y-6">
      <SectionHeadingEditor
        sectionName="Services"
        value={data.sectionCopy.services}
        onChange={(servicesCopy) =>
          onChange({
            ...data,
            sectionCopy: { ...data.sectionCopy, services: servicesCopy },
          })
        }
      />

      <SectionCard
        title={`Services & Offerings (${services.length})`}
        action={
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                services: [
                  ...services,
                  {
                    id: `srv-${Date.now()}`,
                    title: "New Service",
                    tagline: "Short positioning line",
                    description: "Explain what clients or teams get.",
                    icon: "Layers",
                    badge: "Featured",
                    deliverables: ["Architecture blueprint", "Production delivery"],
                  },
                ],
              })
            }
            className="theme-btn-primary px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Service
          </button>
        }
      >
        <div className="space-y-4">
          {services.map((srv, idx) => (
            <div
              key={srv.id}
              className="p-5 rounded-2xl border space-y-3.5"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="grid sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-4">
                  <Field label="Service Title">
                    <input
                      type="text"
                      value={srv.title}
                      onChange={(e) => {
                        const next = [...services];
                        next[idx] = { ...srv, title: e.target.value };
                        onChange({ ...data, services: next });
                      }}
                      className="admin-input"
                    />
                  </Field>
                </div>
                <div className="sm:col-span-3">
                  <Field label="Tagline">
                    <input
                      type="text"
                      value={srv.tagline}
                      onChange={(e) => {
                        const next = [...services];
                        next[idx] = { ...srv, tagline: e.target.value };
                        onChange({ ...data, services: next });
                      }}
                      className="admin-input"
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Badge">
                    <input
                      type="text"
                      value={srv.badge}
                      onChange={(e) => {
                        const next = [...services];
                        next[idx] = { ...srv, badge: e.target.value };
                        onChange({ ...data, services: next });
                      }}
                      className="admin-input"
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Icon">
                    <select
                      value={srv.icon}
                      onChange={(e) => {
                        const next = [...services];
                        next[idx] = { ...srv, icon: e.target.value };
                        onChange({ ...data, services: next });
                      }}
                      className="admin-input"
                    >
                      {ICON_CHOICES.map((ic) => (
                        <option key={ic} value={ic}>
                          {ic}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        services: services.filter((s) => s.id !== srv.id),
                      })
                    }
                    className="w-9 h-9 rounded-lg border flex items-center justify-center text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <Field label="Description">
                <textarea
                  rows={2}
                  value={srv.description}
                  onChange={(e) => {
                    const next = [...services];
                    next[idx] = { ...srv, description: e.target.value };
                    onChange({ ...data, services: next });
                  }}
                  className="admin-input"
                />
              </Field>

              <Field label="Deliverables Checklist">
                <StringListEditor
                  items={srv.deliverables}
                  onChange={(deliverables) => {
                    const next = [...services];
                    next[idx] = { ...srv, deliverables };
                    onChange({ ...data, services: next });
                  }}
                  placeholder="Add deliverable..."
                  addLabel="Add Item"
                />
              </Field>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionHeadingEditor
        sectionName="Testimonials"
        value={data.sectionCopy.testimonials}
        onChange={(testimonialsCopy) =>
          onChange({
            ...data,
            sectionCopy: { ...data.sectionCopy, testimonials: testimonialsCopy },
          })
        }
      />

      <SectionCard
        title={`Testimonials (${testimonials.length})`}
        action={
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                testimonials: [
                  ...testimonials,
                  {
                    id: `test-${Date.now()}`,
                    quote: "An exceptional full-stack engineer who elevates every product.",
                    author: "Client Name",
                    role: "Engineering Manager",
                    company: "Acme Corp",
                    rating: 5,
                    avatarUrl: "",
                  },
                ],
              })
            }
            className="theme-btn-primary px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Testimonial
          </button>
        }
      >
        <div className="space-y-4">
          {testimonials.map((t, idx) => (
            <div
              key={t.id}
              className="p-5 rounded-2xl border space-y-3.5"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm">{t.author}</h4>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      testimonials: testimonials.filter((item) => item.id !== t.id),
                    })
                  }
                  className="text-xs text-rose-400 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>

              <Field label="Quote">
                <textarea
                  rows={3}
                  value={t.quote}
                  onChange={(e) => {
                    const next = [...testimonials];
                    next[idx] = { ...t, quote: e.target.value };
                    onChange({ ...data, testimonials: next });
                  }}
                  className="admin-input"
                />
              </Field>

              <div className="grid sm:grid-cols-4 gap-3">
                <Field label="Author Name">
                  <input
                    type="text"
                    value={t.author}
                    onChange={(e) => {
                      const next = [...testimonials];
                      next[idx] = { ...t, author: e.target.value };
                      onChange({ ...data, testimonials: next });
                    }}
                    className="admin-input"
                  />
                </Field>
                <Field label="Role">
                  <input
                    type="text"
                    value={t.role}
                    onChange={(e) => {
                      const next = [...testimonials];
                      next[idx] = { ...t, role: e.target.value };
                      onChange({ ...data, testimonials: next });
                    }}
                    className="admin-input"
                  />
                </Field>
                <Field label="Company">
                  <input
                    type="text"
                    value={t.company}
                    onChange={(e) => {
                      const next = [...testimonials];
                      next[idx] = { ...t, company: e.target.value };
                      onChange({ ...data, testimonials: next });
                    }}
                    className="admin-input"
                  />
                </Field>
                <Field label="Stars (1-5)">
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={t.rating}
                    onChange={(e) => {
                      const next = [...testimonials];
                      next[idx] = { ...t, rating: Number(e.target.value) || 5 };
                      onChange({ ...data, testimonials: next });
                    }}
                    className="admin-input"
                  />
                </Field>
              </div>

              <FileUploadInput
                label="Author Avatar (Optional)"
                value={t.avatarUrl}
                onChange={(avatarUrl) => {
                  const next = [...testimonials];
                  next[idx] = { ...t, avatarUrl };
                  onChange({ ...data, testimonials: next });
                }}
              />
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
