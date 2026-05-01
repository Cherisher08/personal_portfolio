import { motion } from 'framer-motion'
import { usePath } from '../context/PathContext'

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

const SKILL_MAP = [
  { domain: 'Chess', color: '#34d399', maps: [{ skill: 'Position Evaluation', connects: 'System Architecture' }, { skill: 'Candidate Moves', connects: 'Decision Trees' }, { skill: 'Tactical Patterns', connects: 'Debugging Heuristics' }] },
  { domain: 'Finance', color: '#fbbf24', maps: [{ skill: 'Risk Assessment', connects: 'Trade-off Analysis' }, { skill: 'Position Sizing', connects: 'Scope Management' }, { skill: 'Portfolio Thinking', connects: 'Skill Investment' }] },
  { domain: 'Guitar', color: '#a78bfa', maps: [{ skill: 'Deliberate Practice', connects: 'Skill Development' }, { skill: 'Pattern Recognition', connects: 'Code Patterns' }, { skill: 'Creative Constraints', connects: 'API Design' }] },
]

const STRENGTHS = [
  { title: 'Systems Thinking', description: 'I see components before features. Before writing a line of code, I map the system — inputs, outputs, state, dependencies.', icon: '⬡' },
  { title: 'Decision Under Uncertainty', description: 'Chess and finance both reward patience and preparation. I\'ve trained myself to make good-enough decisions with incomplete information.', icon: '◈' },
  { title: 'Strategic Problem Solving', description: 'I don\'t just solve the presenting problem — I ask why it exists, whether it should be solved, and what solving it affects downstream.', icon: '◎' },
]

export default function About() {
  const { theme } = usePath()

  return (
    <PageWrapper>
      {/* Hero */}
      <div className="mb-16">
        <p className="section-label mb-2">Who I am</p>
        <h1 className="text-3xl font-semibold text-text-primary mb-6">About</h1>
        <div
          className="rounded-xl p-6 border mb-8"
          style={{ background: `${theme.accent}06`, borderColor: `${theme.accent}20` }}
        >
          <p className="text-text-secondary leading-relaxed text-base">
            I'm a full-stack developer with 3+ years building production systems. But the way I think
            about engineering is shaped less by tutorials and more by the three things I spend most of my time
            with: <span className="text-text-primary">chess</span>, <span className="text-text-primary">personal finance</span>,
            and <span className="text-text-primary">software systems</span>.
          </p>
          <p className="text-text-secondary leading-relaxed text-base mt-4">
            They all reduce to the same problem: you have limited resources, imperfect information,
            and a sequence of decisions to make. The goal is to build systems that compound — whether
            that's a codebase, a portfolio, or a position on the board.
          </p>
        </div>
      </div>

      {/* Strengths */}
      <div className="mb-16">
        <p className="section-label mb-6">Core Strengths</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {STRENGTHS.map((s, i) => (
            <motion.div
              key={s.title}
              className="card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-2xl mb-4" style={{ color: theme.accent }}>{s.icon}</div>
              <h3 className="font-semibold text-text-primary mb-2">{s.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Skill-Interest Map */}
      <div className="mb-16">
        <p className="section-label mb-2">Skill Map</p>
        <p className="text-text-muted text-sm mb-8">How hobbies shape how I think about engineering</p>

        <div className="space-y-6">
          {SKILL_MAP.map((domain, i) => (
            <motion.div
              key={domain.domain}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card"
              style={{ borderColor: `${domain.color}30` }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full" style={{ background: domain.color }} />
                <h3 className="font-semibold text-text-primary">{domain.domain}</h3>
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                {domain.maps.map(m => (
                  <div key={m.skill} className="flex items-center gap-2 text-sm">
                    <span className="text-text-muted">{m.skill}</span>
                    <span className="text-text-muted">→</span>
                    <span className="text-text-secondary">{m.connects}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Hobbies */}
      <div className="mb-16">
        <p className="section-label mb-6">Beyond Code</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { emoji: '♟', name: 'Chess', caption: 'Rated ~1650 Blitz. I read chess thinking the same way I read system architectures — looking for structure and leverage points.' },
            { emoji: '🎸', name: 'Guitar', caption: 'Fingerstyle acoustic. Learning guitar taught me that deliberate practice beats passive repetition — in music and in code.' },
            { emoji: '📈', name: 'Finance', caption: 'Index investing with satellite tilts. I apply risk management frameworks from portfolio theory to technical decision-making.' },
          ].map(h => (
            <div key={h.name} className="card text-center">
              <div className="text-4xl mb-3">{h.emoji}</div>
              <h3 className="font-semibold text-text-primary mb-2">{h.name}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{h.caption}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <motion.div
        className="card text-center py-10"
        style={{ borderColor: `${theme.accent}30`, background: `${theme.accent}06` }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-xl font-semibold text-text-primary mb-3">Let's think through something together</h2>
        <p className="text-text-secondary mb-6 text-sm max-w-sm mx-auto">
          Whether it's an architecture decision, an engineering challenge, or a chess position — I'm interested.
        </p>
        <a
          href="mailto:hello@example.com"
          className="btn-primary inline-flex"
          style={{ background: theme.accent, color: '#0e0e10' }}
        >
          Get in touch
        </a>
      </motion.div>
    </PageWrapper>
  )
}
