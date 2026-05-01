import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NODES = [
  {
    id: 'projects',
    label: 'Projects',
    icon: '⬡',
    x: 50, y: 18,
    color: '#22d3ee',
    description: 'Systems I designed and shipped — full stack, thoughtfully architected.',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis'],
    link: '/projects',
  },
  {
    id: 'experience',
    label: 'Experience',
    icon: '◈',
    x: 82, y: 50,
    color: '#34d399',
    description: '3+ years building production systems, making trade-off decisions under real constraints.',
    tags: ['Full Stack', 'Team Lead', 'API Design'],
    link: '/experience',
  },
  {
    id: 'skills',
    label: 'Skills',
    icon: '◎',
    x: 50, y: 82,
    color: '#a78bfa',
    description: 'The tools, patterns, and mental models I reach for most.',
    tags: ['React', 'TypeScript', 'System Design', 'Chess Thinking'],
    link: '/about',
  },
  {
    id: 'writing',
    label: 'Writing',
    icon: '⬜',
    x: 18, y: 50,
    color: '#fbbf24',
    description: 'Decision journals — how I think through engineering, finance, and life.',
    tags: ['Decision Making', 'Trade-offs', 'Mental Models'],
    link: '/writing',
  },
  {
    id: 'core',
    label: 'Systems Thinking',
    icon: '◉',
    x: 50, y: 50,
    color: '#f0f0f5',
    description: 'The common thread: every domain reduces to interconnected decisions.',
    tags: ['Strategy', 'Risk', 'Engineering'],
    link: '/about',
    isCenter: true,
  },
]

const EDGES = [
  { from: 'core', to: 'projects' },
  { from: 'core', to: 'experience' },
  { from: 'core', to: 'skills' },
  { from: 'core', to: 'writing' },
  { from: 'projects', to: 'experience' },
  { from: 'writing', to: 'skills' },
]

function pct(val, size) { return (val / 100) * size }

export default function NodeGraph() {
  const [selected, setSelected] = useState(null)
  const [size, setSize] = useState({ w: 500, h: 400 })
  const containerRef = useRef(null)

  useEffect(() => {
    const obs = new ResizeObserver(entries => {
      const { width } = entries[0].contentRect
      setSize({ w: width, h: Math.min(width * 0.75, 420) })
    })
    if (containerRef.current) obs.observe(containerRef.current)
    return () => obs.disconnect()
  }, [])

  const nodePos = (node) => ({
    cx: pct(node.x, size.w),
    cy: pct(node.y, size.h),
  })

  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="section-label mb-2">Systems Path</p>
        <h2 className="text-2xl font-semibold text-text-primary mb-2">
          Everything is connected
        </h2>
        <p className="text-text-secondary mb-10 max-w-xl">
          My portfolio as a system. Each node is a domain — click to explore.
        </p>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Graph */}
          <div ref={containerRef} className="flex-1 relative">
            <svg
              width={size.w}
              height={size.h}
              className="overflow-visible"
              style={{ display: 'block' }}
            >
              {/* Edges */}
              {EDGES.map((edge, i) => {
                const from = NODES.find(n => n.id === edge.from)
                const to = NODES.find(n => n.id === edge.to)
                const p1 = nodePos(from)
                const p2 = nodePos(to)
                return (
                  <g key={i}>
                    <line
                      x1={p1.cx} y1={p1.cy}
                      x2={p2.cx} y2={p2.cy}
                      stroke="#2a2a35"
                      strokeWidth={1.5}
                    />
                    <line
                      x1={p1.cx} y1={p1.cy}
                      x2={p2.cx} y2={p2.cy}
                      stroke={from.color}
                      strokeWidth={1}
                      strokeOpacity={0.3}
                      strokeDasharray="6 6"
                      style={{ animation: `flow 3s linear infinite` }}
                    />
                  </g>
                )
              })}

              {/* Nodes */}
              {NODES.map(node => {
                const { cx, cy } = nodePos(node)
                const isSelected = selected?.id === node.id
                const r = node.isCenter ? 32 : 26

                return (
                  <g
                    key={node.id}
                    onClick={() => setSelected(isSelected ? null : node)}
                    style={{ cursor: 'pointer' }}
                  >
                    {/* Glow ring */}
                    {isSelected && (
                      <circle
                        cx={cx} cy={cy} r={r + 10}
                        fill="none"
                        stroke={node.color}
                        strokeWidth={1}
                        strokeOpacity={0.3}
                      />
                    )}
                    {/* Node circle */}
                    <circle
                      cx={cx} cy={cy} r={r}
                      fill={isSelected ? `${node.color}22` : '#15151a'}
                      stroke={node.color}
                      strokeWidth={isSelected ? 2 : 1}
                      strokeOpacity={isSelected ? 0.9 : 0.4}
                    />
                    {/* Icon */}
                    <text
                      x={cx} y={cy - 6}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize={node.isCenter ? 18 : 14}
                      fill={node.color}
                      style={{ userSelect: 'none' }}
                    >
                      {node.icon}
                    </text>
                    {/* Label */}
                    <text
                      x={cx} y={cy + (node.isCenter ? 12 : 10)}
                      textAnchor="middle"
                      fontSize={9}
                      fill={node.color}
                      fontFamily="JetBrains Mono, monospace"
                      style={{ userSelect: 'none' }}
                    >
                      {node.label}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Detail panel */}
          <div className="lg:w-72 min-h-[300px]">
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.25 }}
                  className="card h-full flex flex-col"
                  style={{ borderColor: `${selected.color}40` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                      style={{ background: `${selected.color}18`, border: `1px solid ${selected.color}30` }}
                    >
                      {selected.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary">{selected.label}</h3>
                    </div>
                  </div>

                  <p className="text-sm text-text-secondary leading-relaxed mb-5 flex-1">
                    {selected.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {selected.tags.map(t => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>

                  <a
                    href={selected.link}
                    className="btn-ghost text-sm justify-center"
                    style={{ borderColor: `${selected.color}40`, color: selected.color }}
                  >
                    Explore {selected.label} →
                  </a>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="card h-full flex flex-col items-center justify-center text-center border-dashed"
                >
                  <p className="text-4xl mb-4 opacity-20">⬡</p>
                  <p className="text-text-muted text-sm">Click any node in the graph to explore</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
