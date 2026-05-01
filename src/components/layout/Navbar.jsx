import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { usePath } from '../../context/PathContext'

const links = [
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/writing', label: 'Writing' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const { activePath, theme } = usePath()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg/90 backdrop-blur-md border-b border-bg-border' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center transition-all duration-300"
            style={{ background: `${theme.glow}`, border: `1px solid ${theme.accent}30` }}
          >
            <span className="text-sm font-bold" style={{ color: theme.accent }}>D</span>
          </div>
          <span className="font-semibold text-text-primary text-sm tracking-wide">Decision Lab</span>
        </Link>

        {/* Centre: active path badge */}
        <AnimatePresence>
          {activePath !== 'none' && (
            <motion.div
              key={activePath}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="hidden sm:flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full border"
              style={{
                color: theme.accent,
                borderColor: `${theme.accent}40`,
                background: `${theme.accent}0d`,
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse-soft" style={{ background: theme.accent }} />
              {theme.label} mode
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right: nav links */}
        <ul className="flex items-center gap-1">
          {links.map(({ to, label }) => {
            const active = pathname === to
            return (
              <li key={to}>
                <Link
                  to={to}
                  className={`relative px-3 py-1.5 text-sm rounded-md transition-colors duration-200 ${
                    active ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-2 right-2 h-px"
                      style={{ background: theme.accent }}
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </motion.nav>
  )
}
