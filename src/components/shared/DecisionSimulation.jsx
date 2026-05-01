import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePath } from '../../context/PathContext'

const QUESTIONS = [
  {
    id: 'speed',
    question: 'What matters more right now?',
    options: [
      { label: 'Ship fast, iterate later', value: 'fast' },
      { label: 'Build it right the first time', value: 'right' },
    ],
  },
  {
    id: 'scale',
    question: 'What does your system need to handle?',
    options: [
      { label: 'Tens or hundreds of users', value: 'small' },
      { label: 'Thousands or millions of users', value: 'large' },
    ],
  },
  {
    id: 'team',
    question: 'Who will maintain this?',
    options: [
      { label: 'Just me, or a tiny team', value: 'solo' },
      { label: 'A growing or cross-functional team', value: 'team' },
    ],
  },
]

const RESULTS = {
  'fast-small-solo': { title: 'Lean Monolith', summary: 'Ship. Don\'t over-engineer. A single-repo, single-deploy monolith with clear module boundaries will serve you well until constraints change. Optimize when the bottleneck appears — not before.' },
  'fast-small-team': { title: 'Modular Monolith', summary: 'Keep a single repo but define hard internal module boundaries now. Code ownership via folders. Feature flags for safe deploys. You\'ll avoid coordination overhead while setting up for extraction later.' },
  'fast-large-solo': { title: 'Vertical Slice + CDN-first', summary: 'Prioritize the performance ceiling early. Edge caching at Cloudflare or Vercel buys you scale without infra complexity. Keep backend thin and stateless.' },
  'fast-large-team': { title: 'Lightweight Microservices', summary: 'Define service contracts first (OpenAPI). Let teams own their deployments. Use a simple API gateway. Avoid distributed transactions — design around eventual consistency.' },
  'right-small-solo': { title: 'Test-first Monolith', summary: 'Invest in a clean domain model and good test coverage. You\'ll thank yourself in 6 months. Don\'t add services until you feel the real pain of the monolith.' },
  'right-small-team': { title: 'Domain-Driven Modular System', summary: 'DDD-lite: identify your bounded contexts, build team ownership around them. One shared data store is fine — enforce access through repository abstractions.' },
  'right-large-solo': { title: 'Event-Driven Architecture', summary: 'Think in events not calls. A simple message queue (even Postgres LISTEN/NOTIFY to start) decouples your system and makes scaling individual consumers straightforward.' },
  'right-large-team': { title: 'Distributed Systems with SRE principles', summary: 'Define SLOs before writing code. Build for observability first — traces, metrics, structured logs. An architecture is only as reliable as its runbooks.' },
}

export default function DecisionSimulation() {
  const { theme } = usePath()
  const [open, setOpen] = useState(false)
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(0)

  const handleAnswer = (qId, value) => {
    const next = { ...answers, [qId]: value }
    setAnswers(next)
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1)
    }
  }

  const allAnswered = Object.keys(answers).length === QUESTIONS.length
  const resultKey = allAnswered
    ? `${answers.speed}-${answers.scale}-${answers.team}`
    : null
  const result = resultKey ? RESULTS[resultKey] : null

  const reset = () => { setAnswers({}); setStep(0) }

  return (
    <>
      {/* Trigger button */}
      <motion.button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold border-2 transition-all duration-200 shadow-lg"
        style={{
          background: '#15151a',
          borderColor: `${theme.accent}60`,
          color: theme.accent,
          boxShadow: `0 0 24px ${theme.accent}20`,
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title="Decision Simulation"
      >
        ⚡
      </motion.button>

      {/* Modal overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 flex items-center justify-center px-4"
              onClick={e => e.stopPropagation()}
            >
              <div
                className="w-full max-w-md rounded-2xl border p-6 shadow-2xl"
                style={{ background: '#15151a', borderColor: `${theme.accent}30` }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="font-semibold text-text-primary">Decision Simulation</h2>
                    <p className="text-xs font-mono text-text-muted">How would I approach your system?</p>
                  </div>
                  <button onClick={() => setOpen(false)} className="text-text-muted hover:text-text-primary text-lg">✕</button>
                </div>

                {!allAnswered ? (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className="text-xs font-mono text-text-muted mb-2">
                        Q{step + 1} of {QUESTIONS.length}
                      </p>
                      <div className="w-full bg-bg-border rounded-full h-1 mb-5">
                        <div
                          className="h-1 rounded-full transition-all duration-300"
                          style={{ width: `${((step) / QUESTIONS.length) * 100}%`, background: theme.accent }}
                        />
                      </div>
                      <p className="text-text-primary font-medium mb-5">{QUESTIONS[step].question}</p>
                      <div className="space-y-3">
                        {QUESTIONS[step].options.map(opt => (
                          <button
                            key={opt.value}
                            onClick={() => handleAnswer(QUESTIONS[step].id, opt.value)}
                            className="w-full text-left px-4 py-3 rounded-lg border text-sm transition-all duration-200 hover:border-current"
                            style={{ borderColor: '#2a2a35', color: '#9090a8' }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = theme.accent; e.currentTarget.style.color = '#f0f0f5' }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = '#2a2a35'; e.currentTarget.style.color = '#9090a8' }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div
                      className="rounded-lg p-4 border mb-5"
                      style={{ background: `${theme.accent}0a`, borderColor: `${theme.accent}30` }}
                    >
                      <p className="text-xs font-mono mb-2" style={{ color: theme.accent }}>MY RECOMMENDATION</p>
                      <p className="font-semibold text-text-primary mb-2">{result?.title}</p>
                      <p className="text-sm text-text-secondary leading-relaxed">{result?.summary}</p>
                    </div>
                    <button onClick={reset} className="btn-ghost w-full justify-center text-sm">
                      Try different answers
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
