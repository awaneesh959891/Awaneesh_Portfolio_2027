import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Clock, Calendar, ArrowUpRight, X } from "lucide-react";
import type { PortfolioData, BlogPostItem } from "@/types/portfolio";
import { Reveal, TiltCard } from "@/components/motion/MotionPrimitives";

export function BlogSection({ data }: { data: PortfolioData }) {
  const { blogPosts, sectionCopy, theme } = data;
  const publishedPosts = blogPosts.filter((p) => p.published);
  const [activePost, setActivePost] = useState<BlogPostItem | null>(null);

  if (!publishedPosts.length) return null;

  return (
    <section id="blog" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <Reveal intensity={theme.animationIntensity} className="max-w-3xl space-y-3">
          <span
            className="text-xs font-mono-code font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--accent-primary)" }}
          >
            {sectionCopy.blog.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {sectionCopy.blog.heading}
          </h2>
          <p className="text-base" style={{ color: "var(--text-secondary)" }}>
            {sectionCopy.blog.subheading}
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {publishedPosts.map((post, idx) => (
            <Reveal
              key={post.id}
              delay={idx * 0.08}
              intensity={theme.animationIntensity}
            >
              <TiltCard
                intensity={theme.animationIntensity}
                onClick={() => setActivePost(post)}
                className="h-full flex flex-col cursor-pointer"
              >
                {post.coverUrl && (
                  <img
                    src={post.coverUrl}
                    alt={post.title}
                    className="w-full h-40 object-cover border-b"
                    style={{ borderColor: "var(--border-subtle)" }}
                  />
                )}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div
                      className="flex items-center gap-3 text-xs font-mono-code"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold leading-snug group-hover:text-[var(--accent-primary)] transition-colors">
                      {post.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed line-clamp-3"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md text-xs font-mono-code"
                          style={{
                            background: "rgba(var(--accent-primary-rgb), 0.12)",
                            color: "var(--accent-primary)",
                          }}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div
                      className="pt-3 border-t flex items-center justify-between text-xs font-semibold"
                      style={{
                        borderColor: "var(--border-subtle)",
                        color: "var(--accent-primary)",
                      }}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" /> Read Article
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.article
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl border shadow-2xl p-6 sm:p-8 space-y-6 relative"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-strong)",
              }}
            >
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="absolute top-5 right-5 w-9 h-9 rounded-xl flex items-center justify-center border cursor-pointer"
                style={{
                  background: "var(--bg-glass)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-3 pr-10">
                <div
                  className="flex flex-wrap items-center gap-3 text-xs font-mono-code"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span>{activePost.date}</span>
                  <span>•</span>
                  <span>{activePost.readTime}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                  {activePost.title}
                </h3>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activePost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-xs font-mono-code"
                      style={{
                        background: "rgba(var(--accent-primary-rgb), 0.14)",
                        color: "var(--accent-primary)",
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {activePost.coverUrl && (
                <img
                  src={activePost.coverUrl}
                  alt={activePost.title}
                  className="w-full max-h-64 object-cover rounded-2xl"
                />
              )}

              <div className="space-y-4">
                {activePost.content.split(/\n\s*\n/).map((para, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-base leading-relaxed whitespace-pre-line"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
