import { useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePath } from '../context/PathContext'
import LandingHero from '../components/landing/LandingHero'
import PathSelector from '../components/landing/PathSelector'
import ChessBoard from '../components/chess/ChessBoard'
import TradingDashboard from '../components/finance/TradingDashboard'
import NodeGraph from '../components/systems/NodeGraph'

const PATH_COMPONENTS = {
  strategy: ChessBoard,
  risk: TradingDashboard,
  systems: NodeGraph,
}

export default function Home() {
  const { activePath, setActivePath, theme } = usePath()
  const pathSectionRef = useRef(null)

  const handleExplore = () => {
    pathSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const ActivePathComponent = PATH_COMPONENTS[activePath] || null

  return (
    <div>
      <LandingHero onExplore={handleExplore} />

      <div ref={pathSectionRef}>
        <PathSelector onSelect={setActivePath} />
      </div>

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-bg-border to-transparent" />
      </div>

      {/* Active path experience */}
      <AnimatePresence mode="wait">
        {ActivePathComponent && (
          <motion.div
            key={activePath}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <ActivePathComponent />
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA to explore sections */}
      <section className="py-20 px-6">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label mb-4">Keep exploring</p>
          <h2 className="text-2xl font-semibold text-text-primary mb-6">
            There's more to see
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { href: '/experience', label: 'Work Experience', icon: '◈' },
              { href: '/projects', label: 'Projects', icon: '⬡' },
              { href: '/writing', label: 'Writing', icon: '⬜' },
              { href: '/about', label: 'About Me', icon: '◎' },
            ].map(({ href, label, icon }) => (
              <a
                key={href}
                href={href}
                className="btn-ghost flex items-center gap-2"
                style={{ borderColor: `${theme.accent}40` }}
              >
                <span style={{ color: theme.accent }}>{icon}</span>
                {label}
              </a>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  )
}
