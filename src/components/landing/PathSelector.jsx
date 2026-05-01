import { motion } from 'framer-motion'
import { usePath } from '../../context/PathContext'

const paths = [
  {
    id: 'strategy',
    icon: '♟',
    label: 'Strategy',
    tagline: 'Chess-inspired thinking',
    description: 'Evaluate positions, anticipate moves, choose the best path forward.',
    accent: '#34d399',
    glow: 'rgba(52,211,153,0.15)',
  },
  {
    id: 'risk',
    icon: '📈',
    label: 'Risk',
    tagline: 'Finance-inspired reasoning',
    description: 'Weigh trade-offs, manage uncertainty, optimize for the long game.',
    accent: '#fbbf24',
    glow: 'rgba(251,191,36,0.12)',
  },
  {
    id: 'systems',
    icon: '⬡',
    label: 'Systems',
    tagline: 'Engineering-first design',
    description: 'Map components, trace flows, architect for clarity and scale.',
    accent: '#22d3ee',
    glow: 'rgba(34,211,238,0.12)',
  },
]

export default function PathSelector({ onSelect }) {
  const { activePath } = usePath()

  return (
    <section className="py-20 px-6">
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2 }}
      >
        <p className="section-label text-center mb-3">Choose your lens</p>
        <h2 className="text-2xl font-semibold text-center text-text-primary mb-12">
          Three ways to see how I think
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {paths.map((path, i) => {
            const isActive = activePath === path.id
            return (
              <motion.button
                key={path.id}
                onClick={() => onSelect(path.id)}
                className="relative text-left p-6 rounded-xl border transition-all duration-100 outline-none group"
                style={{
                  background: isActive ? path.glow : '#15151a',
                  borderColor: isActive ? `${path.accent}60` : '#2a2a35',
                  boxShadow: isActive ? `0 0 24px ${path.glow}` : 'none',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, boxShadow: `0 8px 32px ${path.glow}` }}
                whileTap={{ scale: 0.98 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="path-active"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: path.glow, border: `1px solid ${path.accent}40` }}
                  />
                )}

                <div className="relative z-10">
                  <div className="text-3xl mb-4">{path.icon}</div>
                  <h3 className="font-semibold text-text-primary mb-0.5" style={{ color: isActive ? path.accent : undefined }}>
                    {path.label}
                  </h3>
                  <p className="text-xs font-mono text-text-muted mb-3">{path.tagline}</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{path.description}</p>

                  <div
                    className="mt-5 flex items-center gap-1.5 text-xs font-medium transition-opacity duration-100"
                    style={{ color: path.accent, opacity: isActive ? 1 : 0.5 }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: path.accent }} />
                    {isActive ? 'Exploring' : 'Explore this lens'}
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
