import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { usePath } from '../context/PathContext'
import { projects } from '../content/projects'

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

export default function Projects() {
  const { theme } = usePath()
  const [expanded, setExpanded] = useState(null)

  return (
    <PageWrapper>
      <p className="section-label mb-2">Portfolio</p>
      <h1 className="text-3xl font-semibold text-text-primary mb-3">Projects</h1>
      <p className="text-text-secondary mb-14 max-w-xl">
        Each project is a system. I document the problem, architecture, and the trade-offs I made.
      </p>

      <div className="space-y-6">
        {projects.map((proj, i) => (
          <motion.article
            key={proj.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <div
              className="card cursor-pointer group"
              style={{ borderColor: expanded === proj.id ? `${proj.color}40` : '#2a2a35' }}
              onClick={() => setExpanded(expanded === proj.id ? null : proj.id)}
            >
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ background: proj.color }}
                  />
                  <div>
                    <h2 className="text-lg font-semibold text-text-primary">{proj.name}</h2>
                    <p className="text-sm text-text-muted">{proj.tagline}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span
                    className="text-xs font-mono px-2 py-0.5 rounded-md border"
                    style={{ color: proj.color, borderColor: `${proj.color}40`, background: `${proj.color}12` }}
                  >
                    {proj.status}
                  </span>
                  <span style={{ color: theme.accent, fontSize: 11, transform: expanded === proj.id ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}>▼</span>
                </div>
              </div>

              <p className="text-sm text-text-secondary mb-4 leading-relaxed">{proj.problem}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {proj.stack.map(s => <span key={s} className="tag">{s}</span>)}
              </div>

              <div className="flex gap-3" onClick={e => e.stopPropagation()}>
                <a href={proj.github} className="btn-ghost text-xs py-1.5 px-3">
                  <Github size={13} /> GitHub
                </a>
                <a href={proj.demo} className="btn-ghost text-xs py-1.5 px-3" style={{ borderColor: `${proj.color}40`, color: proj.color }}>
                  <ExternalLink size={13} /> Live Demo
                </a>
              </div>

              {/* Expanded */}
              <AnimatePresence>
                {expanded === proj.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35 }}
                    className="mt-6 pt-6 border-t border-bg-border space-y-6 overflow-hidden"
                  >
                    {/* Architecture */}
                    <div>
                      <p className="text-xs font-mono text-text-muted mb-2">ARCHITECTURE</p>
                      <p className="text-sm text-text-secondary leading-relaxed">{proj.architecture}</p>
                    </div>

                    {/* Trade-offs */}
                    <div>
                      <p className="text-xs font-mono mb-3" style={{ color: proj.color }}>TRADE-OFFS MADE</p>
                      <div className="space-y-3">
                        {proj.tradeoffs.map((t, ti) => (
                          <div key={ti} className="rounded-lg p-4 border" style={{ background: `${proj.color}08`, borderColor: `${proj.color}20` }}>
                            <p className="text-sm font-medium text-text-primary mb-1">{t.choice}</p>
                            <p className="text-sm text-text-muted leading-relaxed">{t.reason}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Decision */}
                    <div>
                      <p className="text-xs font-mono text-text-muted mb-2">KEY DECISION</p>
                      <p className="text-sm text-text-secondary leading-relaxed">{proj.decisions}</p>
                    </div>

                    {/* Impact */}
                    <div>
                      <p className="text-xs font-mono text-text-muted mb-2">IMPACT</p>
                      <ul className="space-y-1">
                        {proj.impact.map(imp => (
                          <li key={imp} className="flex items-start gap-2 text-sm text-text-secondary">
                            <span style={{ color: proj.color }} className="mt-0.5 flex-shrink-0">→</span>{imp}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Challenges */}
                    <div>
                      <p className="text-xs font-mono text-text-muted mb-2">CHALLENGES</p>
                      <ul className="space-y-1">
                        {proj.challenges.map(c => (
                          <li key={c} className="flex items-start gap-2 text-sm text-text-secondary">
                            <span className="text-text-muted mt-0.5 flex-shrink-0">·</span>{c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.article>
        ))}
      </div>
    </PageWrapper>
  )
}
