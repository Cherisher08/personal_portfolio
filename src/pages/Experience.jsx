import { useState } from 'react'
import { motion } from 'framer-motion'
import { usePath } from '../context/PathContext'
import { experience } from '../content/experience'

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

export default function Experience() {
  const { theme } = usePath()
  const [expanded, setExpanded] = useState(null)

  return (
    <PageWrapper>
      <p className="section-label mb-2">Career</p>
      <h1 className="text-3xl font-semibold text-text-primary mb-3">Work Experience</h1>
      <p className="text-text-secondary mb-14 max-w-xl">
        Each role is framed as a system problem — the constraint, the decision, and the outcome.
      </p>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 bottom-0 w-px bg-bg-border" />

        <div className="space-y-10">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative pl-12"
            >
              {/* Timeline dot */}
              <div
                className="absolute left-0 top-1 w-8 h-8 rounded-full border flex items-center justify-center bg-bg-surface text-xs font-mono"
                style={{ borderColor: `${theme.accent}50`, color: theme.accent }}
              >
                {exp.id}
              </div>

              <div className="card group cursor-pointer" onClick={() => setExpanded(expanded === exp.id ? null : exp.id)}>
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-text-primary">{exp.role}</h2>
                    <p className="text-text-muted text-sm font-mono">{exp.company} · {exp.period}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="tag">{exp.duration}</span>
                    <span
                      className="text-xs transition-transform duration-300"
                      style={{ color: theme.accent, transform: expanded === exp.id ? 'rotate(180deg)' : 'none' }}
                    >▼</span>
                  </div>
                </div>

                {/* Problem */}
                <div className="mb-4">
                  <p className="text-xs font-mono text-text-muted mb-1.5">PROBLEM</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{exp.problem}</p>
                </div>

                {/* Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {exp.stack.map(s => <span key={s} className="tag">{s}</span>)}
                </div>

                {/* Expanded section */}
                {expanded === exp.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.35 }}
                    className="mt-6 pt-6 border-t border-bg-border space-y-6"
                  >
                    {/* Constraints */}
                    <div>
                      <p className="text-xs font-mono text-text-muted mb-2">CONSTRAINTS</p>
                      <ul className="space-y-1">
                        {exp.constraints.map(c => (
                          <li key={c} className="flex items-start gap-2 text-sm text-text-secondary">
                            <span className="text-text-muted mt-0.5 flex-shrink-0">·</span>{c}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Key Decisions */}
                    <div>
                      <p className="text-xs font-mono mb-3" style={{ color: theme.accent }}>KEY DECISIONS</p>
                      <div className="space-y-3">
                        {exp.decisions.map((d, di) => (
                          <div
                            key={di}
                            className="rounded-lg p-4 border"
                            style={{ background: `${theme.accent}08`, borderColor: `${theme.accent}20` }}
                          >
                            <p className="text-sm font-medium text-text-primary mb-1.5">{d.decision}</p>
                            <p className="text-sm text-text-muted leading-relaxed">
                              <span className="font-mono text-xs mr-1" style={{ color: theme.accent }}>WHY</span>
                              {d.why}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Impact */}
                    <div>
                      <p className="text-xs font-mono text-text-muted mb-2">IMPACT</p>
                      <ul className="space-y-1">
                        {exp.impact.map(imp => (
                          <li key={imp} className="flex items-start gap-2 text-sm text-text-secondary">
                            <span style={{ color: theme.accent }} className="mt-0.5 flex-shrink-0">→</span>{imp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageWrapper>
  )
}
