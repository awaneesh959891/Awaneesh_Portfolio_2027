import { Plus, Trash2, ArrowUp, ArrowDown, Star } from "lucide-react";
import type { PortfolioData, ProjectItem, SkillCategory } from "@/types/portfolio";
import {
  Field,
  FileUploadInput,
  SectionCard,
  SectionHeadingEditor,
  ToggleSwitch,
} from "@/components/admin/AdminFields";
import { ICON_CHOICES } from "@/components/ui/IconMap";

export function ProjectsTab({
  data,
  onChange,
}: {
  data: PortfolioData;
  onChange: (next: PortfolioData) => void;
}) {
  const { projects } = data;

  const updateProject = (idx: number, patch: Partial<ProjectItem>) => {
    const next = [...projects];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...data, projects: next });
  };

  const moveProject = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= projects.length) return;
    const next = [...projects];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    onChange({ ...data, projects: next });
  };

  const addProject = () => {
    const fresh: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: "New Project",
      tagline: "Concise one-line value proposition.",
      category: "Full-Stack",
      featured: true,
      year: String(new Date().getFullYear()),
      imageUrl: "",
      accentColor: data.theme.accentPrimary,
      description: "Full project overview displayed on the card and case study modal.",
      challenge: "What bottleneck or problem did this solve?",
      solution: "How did you architect and build it?",
      impact: "Measurable business or technical outcome.",
      metrics: "99.9% uptime • 2x faster",
      techStack: ["React", "TypeScript", ".NET"],
      liveUrl: "",
      githubUrl: "",
    };
    onChange({ ...data, projects: [fresh, ...projects] });
  };

  return (
    <div className="space-y-6">
      <SectionHeadingEditor
        sectionName="Projects"
        value={data.sectionCopy.projects}
        onChange={(projectsCopy) =>
          onChange({
            ...data,
            sectionCopy: { ...data.sectionCopy, projects: projectsCopy },
          })
        }
      />

      <SectionCard
        title={`Projects & Case Studies (${projects.length})`}
        description="Add, reorder, upload screenshots, and write detailed Challenge / Solution / Impact stories."
        action={
          <button
            type="button"
            onClick={addProject}
            className="theme-btn-primary px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add New Project
          </button>
        }
      >
        <div className="space-y-5">
          {projects.map((proj, idx) => (
            <div
              key={proj.id}
              className="p-5 rounded-2xl border space-y-4"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-3.5 h-3.5 rounded-full"
                    style={{ background: proj.accentColor || "var(--accent-primary)" }}
                  />
                  <h4 className="font-display font-bold text-base">
                    {proj.title || "Untitled Project"}
                  </h4>
                  {proj.featured && (
                    <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400">
                      <Star className="w-3 h-3 fill-amber-400" /> Featured
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveProject(idx, -1)}
                    className="w-8 h-8 rounded-lg border flex items-center justify-center disabled:opacity-30 cursor-pointer"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === projects.length - 1}
                    onClick={() => moveProject(idx, 1)}
                    className="w-8 h-8 rounded-lg border flex items-center justify-center disabled:opacity-30 cursor-pointer"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        projects: projects.filter((p) => p.id !== proj.id),
                      })
                    }
                    className="w-8 h-8 rounded-lg border flex items-center justify-center text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <Field label="Project Title">
                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => updateProject(idx, { title: e.target.value })}
                    className="admin-input"
                  />
                </Field>
                <Field label="Category (auto-creates filter tabs)">
                  <input
                    type="text"
                    value={proj.category}
                    onChange={(e) => updateProject(idx, { category: e.target.value })}
                    className="admin-input"
                  />
                </Field>
                <Field label="Year">
                  <input
                    type="text"
                    value={proj.year}
                    onChange={(e) => updateProject(idx, { year: e.target.value })}
                    className="admin-input"
                  />
                </Field>
                <Field label="Card Accent Color">
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={proj.accentColor || "#10b981"}
                      onChange={(e) => updateProject(idx, { accentColor: e.target.value })}
                      className="w-10 h-9 rounded-lg border bg-transparent cursor-pointer"
                      style={{ borderColor: "var(--border-subtle)" }}
                    />
                    <input
                      type="text"
                      value={proj.accentColor}
                      onChange={(e) => updateProject(idx, { accentColor: e.target.value })}
                      className="admin-input font-mono-code"
                    />
                  </div>
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <Field label="Short Tagline">
                  <input
                    type="text"
                    value={proj.tagline}
                    onChange={(e) => updateProject(idx, { tagline: e.target.value })}
                    className="admin-input"
                  />
                </Field>
                <Field label="Highlight Metrics Pill">
                  <input
                    type="text"
                    value={proj.metrics}
                    onChange={(e) => updateProject(idx, { metrics: e.target.value })}
                    placeholder="e.g. 120K events/min • -62% latency"
                    className="admin-input"
                  />
                </Field>
              </div>

              <FileUploadInput
                label="Project Cover Screenshot"
                value={proj.imageUrl}
                onChange={(imageUrl) => updateProject(idx, { imageUrl })}
              />

              <Field label="Overview Description">
                <textarea
                  rows={2}
                  value={proj.description}
                  onChange={(e) => updateProject(idx, { description: e.target.value })}
                  className="admin-input"
                />
              </Field>

              <div className="grid md:grid-cols-3 gap-3.5">
                <Field label="Case Study: Challenge">
                  <textarea
                    rows={3}
                    value={proj.challenge}
                    onChange={(e) => updateProject(idx, { challenge: e.target.value })}
                    className="admin-input"
                  />
                </Field>
                <Field label="Case Study: Solution / Architecture">
                  <textarea
                    rows={3}
                    value={proj.solution}
                    onChange={(e) => updateProject(idx, { solution: e.target.value })}
                    className="admin-input"
                  />
                </Field>
                <Field label="Case Study: Measured Impact">
                  <textarea
                    rows={3}
                    value={proj.impact}
                    onChange={(e) => updateProject(idx, { impact: e.target.value })}
                    className="admin-input"
                  />
                </Field>
              </div>

              <div className="grid sm:grid-cols-3 gap-3.5">
                <Field label="Tech Stack (comma separated)">
                  <input
                    type="text"
                    value={proj.techStack.join(", ")}
                    onChange={(e) =>
                      updateProject(idx, {
                        techStack: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="admin-input"
                  />
                </Field>
                <Field label="Live Demo URL">
                  <input
                    type="text"
                    value={proj.liveUrl}
                    onChange={(e) => updateProject(idx, { liveUrl: e.target.value })}
                    placeholder="https://..."
                    className="admin-input"
                  />
                </Field>
                <Field label="GitHub Repo URL">
                  <input
                    type="text"
                    value={proj.githubUrl}
                    onChange={(e) => updateProject(idx, { githubUrl: e.target.value })}
                    placeholder="https://github.com/..."
                    className="admin-input"
                  />
                </Field>
              </div>

              <ToggleSwitch
                checked={proj.featured}
                onChange={(featured) => updateProject(idx, { featured })}
                label="Mark as Featured Project"
              />
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function SkillsTab({
  data,
  onChange,
}: {
  data: PortfolioData;
  onChange: (next: PortfolioData) => void;
}) {
  const { skillCategories } = data;

  const updateCategory = (idx: number, patch: Partial<SkillCategory>) => {
    const next = [...skillCategories];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...data, skillCategories: next });
  };

  return (
    <div className="space-y-6">
      <SectionHeadingEditor
        sectionName="Skills"
        value={data.sectionCopy.skills}
        onChange={(skillsCopy) =>
          onChange({
            ...data,
            sectionCopy: { ...data.sectionCopy, skills: skillsCopy },
          })
        }
      />

      <SectionCard
        title={`Skill Disciplines (${skillCategories.length})`}
        description="Organize your technical stack into interactive tabs with animated proficiency meters."
        action={
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                skillCategories: [
                  ...skillCategories,
                  {
                    id: `cat-${Date.now()}`,
                    name: "New Category",
                    description: "Describe this discipline.",
                    icon: "Code2",
                    skills: [
                      {
                        id: `sk-${Date.now()}`,
                        name: "New Skill",
                        level: 85,
                        years: "2 yrs",
                        tag: "Core",
                      },
                    ],
                  },
                ],
              })
            }
            className="theme-btn-primary px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Skill Category
          </button>
        }
      >
        <div className="space-y-5">
          {skillCategories.map((cat, catIdx) => (
            <div
              key={cat.id}
              className="p-5 rounded-2xl border space-y-4"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="grid sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-4">
                  <Field label="Category Name">
                    <input
                      type="text"
                      value={cat.name}
                      onChange={(e) => updateCategory(catIdx, { name: e.target.value })}
                      className="admin-input"
                    />
                  </Field>
                </div>
                <div className="sm:col-span-5">
                  <Field label="Short Description">
                    <input
                      type="text"
                      value={cat.description}
                      onChange={(e) =>
                        updateCategory(catIdx, { description: e.target.value })
                      }
                      className="admin-input"
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Icon">
                    <select
                      value={cat.icon}
                      onChange={(e) => updateCategory(catIdx, { icon: e.target.value })}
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
                        skillCategories: skillCategories.filter((c) => c.id !== cat.id),
                      })
                    }
                    className="w-9 h-9 rounded-lg border flex items-center justify-center text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                {cat.skills.map((sk, skIdx) => (
                  <div
                    key={sk.id}
                    className="grid sm:grid-cols-12 gap-2.5 items-center p-2.5 rounded-xl border"
                    style={{
                      background: "var(--bg-glass)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <div className="sm:col-span-4">
                      <input
                        type="text"
                        value={sk.name}
                        onChange={(e) => {
                          const nextSkills = [...cat.skills];
                          nextSkills[skIdx] = { ...sk, name: e.target.value };
                          updateCategory(catIdx, { skills: nextSkills });
                        }}
                        placeholder="Skill name"
                        className="admin-input"
                      />
                    </div>
                    <div className="sm:col-span-3 flex items-center gap-2">
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={sk.level}
                        onChange={(e) => {
                          const nextSkills = [...cat.skills];
                          nextSkills[skIdx] = { ...sk, level: Number(e.target.value) };
                          updateCategory(catIdx, { skills: nextSkills });
                        }}
                        className="w-full accent-[var(--accent-primary)]"
                      />
                      <span className="text-xs font-mono-code w-9 text-right">
                        {sk.level}%
                      </span>
                    </div>
                    <div className="sm:col-span-2">
                      <input
                        type="text"
                        value={sk.years}
                        onChange={(e) => {
                          const nextSkills = [...cat.skills];
                          nextSkills[skIdx] = { ...sk, years: e.target.value };
                          updateCategory(catIdx, { skills: nextSkills });
                        }}
                        placeholder="e.g. 4 yrs"
                        className="admin-input"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <input
                        type="text"
                        value={sk.tag}
                        onChange={(e) => {
                          const nextSkills = [...cat.skills];
                          nextSkills[skIdx] = { ...sk, tag: e.target.value };
                          updateCategory(catIdx, { skills: nextSkills });
                        }}
                        placeholder="Badge (Core)"
                        className="admin-input"
                      />
                    </div>
                    <div className="sm:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          updateCategory(catIdx, {
                            skills: cat.skills.filter((s) => s.id !== sk.id),
                          })
                        }
                        className="w-8 h-8 rounded-lg border flex items-center justify-center text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                        style={{ borderColor: "var(--border-subtle)" }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    updateCategory(catIdx, {
                      skills: [
                        ...cat.skills,
                        {
                          id: `sk-${Date.now()}`,
                          name: "New Technology",
                          level: 85,
                          years: "2 yrs",
                          tag: "Core",
                        },
                      ],
                    })
                  }
                  className="theme-btn-secondary px-3 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Skill to {cat.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
