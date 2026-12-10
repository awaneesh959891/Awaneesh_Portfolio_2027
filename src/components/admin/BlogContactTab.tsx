import { Plus, Trash2 } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import {
  Field,
  FileUploadInput,
  SectionCard,
  SectionHeadingEditor,
  ToggleSwitch,
} from "@/components/admin/AdminFields";

export function BlogContactTab({
  data,
  onChange,
}: {
  data: PortfolioData;
  onChange: (next: PortfolioData) => void;
}) {
  const { blogPosts, contact } = data;

  return (
    <div className="space-y-6">
      <SectionHeadingEditor
        sectionName="Articles / Blog"
        value={data.sectionCopy.blog}
        onChange={(blogCopy) =>
          onChange({
            ...data,
            sectionCopy: { ...data.sectionCopy, blog: blogCopy },
          })
        }
      />

      <SectionCard
        title={`Articles & Field Notes (${blogPosts.length})`}
        description="Write and publish technical articles directly on your portfolio."
        action={
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                blogPosts: [
                  {
                    id: `post-${Date.now()}`,
                    title: "New Engineering Note",
                    excerpt: "Short summary shown on the article card.",
                    content:
                      "Write your article paragraphs here.\n\nSeparate paragraphs with a blank line for clean typography.",
                    date: new Date().toLocaleDateString("en-US", {
                      month: "short",
                      day: "2-digit",
                      year: "numeric",
                    }),
                    readTime: "4 min read",
                    tags: ["Engineering", "Full-Stack"],
                    coverUrl: "",
                    published: true,
                  },
                  ...blogPosts,
                ],
              })
            }
            className="theme-btn-primary px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> New Article
          </button>
        }
      >
        <div className="space-y-5">
          {blogPosts.map((post, idx) => (
            <div
              key={post.id}
              className="p-5 rounded-2xl border space-y-4"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-display font-bold text-base">
                  {post.title || "Untitled Article"}
                </h4>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      blogPosts: blogPosts.filter((p) => p.id !== post.id),
                    })
                  }
                  className="w-8 h-8 rounded-lg border flex items-center justify-center text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid sm:grid-cols-3 gap-3.5">
                <Field label="Article Title">
                  <input
                    type="text"
                    value={post.title}
                    onChange={(e) => {
                      const next = [...blogPosts];
                      next[idx] = { ...post, title: e.target.value };
                      onChange({ ...data, blogPosts: next });
                    }}
                    className="admin-input"
                  />
                </Field>
                <Field label="Publish Date">
                  <input
                    type="text"
                    value={post.date}
                    onChange={(e) => {
                      const next = [...blogPosts];
                      next[idx] = { ...post, date: e.target.value };
                      onChange({ ...data, blogPosts: next });
                    }}
                    className="admin-input"
                  />
                </Field>
                <Field label="Read Time">
                  <input
                    type="text"
                    value={post.readTime}
                    onChange={(e) => {
                      const next = [...blogPosts];
                      next[idx] = { ...post, readTime: e.target.value };
                      onChange({ ...data, blogPosts: next });
                    }}
                    className="admin-input"
                  />
                </Field>
              </div>

              <Field label="Tags (comma separated)">
                <input
                  type="text"
                  value={post.tags.join(", ")}
                  onChange={(e) => {
                    const next = [...blogPosts];
                    next[idx] = {
                      ...post,
                      tags: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    };
                    onChange({ ...data, blogPosts: next });
                  }}
                  className="admin-input"
                />
              </Field>

              <FileUploadInput
                label="Cover Image (Optional)"
                value={post.coverUrl}
                onChange={(coverUrl) => {
                  const next = [...blogPosts];
                  next[idx] = { ...post, coverUrl };
                  onChange({ ...data, blogPosts: next });
                }}
              />

              <Field label="Card Excerpt">
                <textarea
                  rows={2}
                  value={post.excerpt}
                  onChange={(e) => {
                    const next = [...blogPosts];
                    next[idx] = { ...post, excerpt: e.target.value };
                    onChange({ ...data, blogPosts: next });
                  }}
                  className="admin-input"
                />
              </Field>

              <Field label="Full Article Body">
                <textarea
                  rows={6}
                  value={post.content}
                  onChange={(e) => {
                    const next = [...blogPosts];
                    next[idx] = { ...post, content: e.target.value };
                    onChange({ ...data, blogPosts: next });
                  }}
                  className="admin-input"
                />
              </Field>

              <ToggleSwitch
                checked={post.published}
                onChange={(published) => {
                  const next = [...blogPosts];
                  next[idx] = { ...post, published };
                  onChange({ ...data, blogPosts: next });
                }}
                label="Published on Public Portfolio"
              />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Contact Section Copy & Messaging"
        description="Customize headings, availability notice, response time, and form success confirmation."
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Eyebrow">
            <input
              type="text"
              value={contact.eyebrow}
              onChange={(e) =>
                onChange({ ...data, contact: { ...contact, eyebrow: e.target.value } })
              }
              className="admin-input"
            />
          </Field>
          <Field label="Response Time Note">
            <input
              type="text"
              value={contact.responseTime}
              onChange={(e) =>
                onChange({ ...data, contact: { ...contact, responseTime: e.target.value } })
              }
              className="admin-input"
            />
          </Field>
        </div>

        <Field label="Heading">
          <input
            type="text"
            value={contact.heading}
            onChange={(e) =>
              onChange({ ...data, contact: { ...contact, heading: e.target.value } })
            }
            className="admin-input"
          />
        </Field>

        <Field label="Subheading">
          <textarea
            rows={2}
            value={contact.subheading}
            onChange={(e) =>
              onChange({ ...data, contact: { ...contact, subheading: e.target.value } })
            }
            className="admin-input"
          />
        </Field>

        <Field label="Availability Note">
          <input
            type="text"
            value={contact.availabilityNote}
            onChange={(e) =>
              onChange({
                ...data,
                contact: { ...contact, availabilityNote: e.target.value },
              })
            }
            className="admin-input"
          />
        </Field>

        <Field label="Contact Form Success Confirmation">
          <textarea
            rows={2}
            value={contact.formSuccessMessage}
            onChange={(e) =>
              onChange({
                ...data,
                contact: { ...contact, formSuccessMessage: e.target.value },
              })
            }
            className="admin-input"
          />
        </Field>
      </SectionCard>
    </div>
  );
}
