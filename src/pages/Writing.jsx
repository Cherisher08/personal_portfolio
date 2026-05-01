import { useState } from 'react'
import { motion } from 'framer-motion'
import { usePath } from '../context/PathContext'
import { posts, categories } from '../content/posts'

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="pt-20 pb-24 px-6 max-w-4xl mx-auto"
    >
      {children}
    </motion.div>
  )
}

export default function Writing() {
  const { theme } = usePath()
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? posts
    : posts.filter(p => p.category === activeCategory)

  return (
    <PageWrapper>
      <p className="section-label mb-2">Decision Journal</p>
      <h1 className="text-3xl font-semibold text-text-primary mb-3">Writing</h1>
      <p className="text-text-secondary mb-10 max-w-xl">
        Posts framed not as tutorials but as thought processes — how I reason through engineering, finance, chess, and life.
      </p>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200"
            style={{
              background: activeCategory === cat ? `${theme.accent}18` : 'transparent',
              borderColor: activeCategory === cat ? `${theme.accent}60` : '#2a2a35',
              color: activeCategory === cat ? theme.accent : '#9090a8',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Posts grid */}
      <motion.div layout className="grid gap-5">
        {filtered.map((post, i) => (
          <motion.article
            key={post.id}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="card group cursor-pointer hover:border-opacity-70"
            style={{ borderColor: `${post.color}25` }}
          >
            <div className="flex flex-wrap items-start gap-4">
              {/* Color bar */}
              <div className="w-1 self-stretch rounded-full flex-shrink-0" style={{ background: post.color, minHeight: '80px' }} />

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className="text-xs font-mono px-2 py-0.5 rounded border"
                    style={{ color: post.color, borderColor: `${post.color}40`, background: `${post.color}10` }}
                  >
                    {post.category}
                  </span>
                  <span className="text-xs text-text-muted font-mono">{post.date}</span>
                  <span className="text-xs text-text-muted font-mono">· {post.readTime} read</span>
                </div>

                <h2 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-white transition-colors">
                  {post.title}
                </h2>

                <p className="text-sm text-text-secondary leading-relaxed mb-3">{post.excerpt}</p>

                {/* Decision frame */}
                <div
                  className="rounded-lg px-3 py-2 mb-3 border text-sm italic"
                  style={{ background: `${post.color}08`, borderColor: `${post.color}20`, color: '#9090a8' }}
                >
                  <span className="not-italic text-xs font-mono mr-1" style={{ color: post.color }}>?</span>
                  {post.decisionFrame}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-text-muted">
          No posts in this category yet.
        </div>
      )}
    </PageWrapper>
  )
}
