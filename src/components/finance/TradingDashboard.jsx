import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip,
  Scatter, ReferenceLine, Area, ResponsiveContainer,
} from 'recharts'

const OUTCOMES = [
  // slider 0-20: High Risk
  {
    range: [0, 20],
    label: 'High Risk / Max Speed',
    description: 'Move fast. Deploy directly. Optimize for iteration velocity — bugs are feedback in disguise.',
    style: 'Cowboy coding with intent.',
    arch: 'Monolith · No abstraction · Direct DB calls · Single deploy pipeline',
    tradeoff: 'Ships in days. Breaks in weeks. Debt compounds.',
    color: '#f87171',
    allocation: [{ name: 'Speed', value: 80 }, { name: 'Safety', value: 5 }, { name: 'Scale', value: 15 }],
  },
  // slider 20-45: Balanced Aggressive
  {
    range: [20, 45],
    label: 'Balanced — Speed-forward',
    description: 'Prioritize delivery with just enough structure. Feature flags. Trunk-based dev. Tech debt tracked.',
    style: 'Pragmatic engineering.',
    arch: 'Modular monolith · Service boundaries defined · CI/CD · Observability',
    tradeoff: 'Fast enough, maintainable enough. Best for early-stage products.',
    color: '#fbbf24',
    allocation: [{ name: 'Speed', value: 55 }, { name: 'Safety', value: 25 }, { name: 'Scale', value: 20 }],
  },
  // slider 45-70: Balanced Stable
  {
    range: [45, 70],
    label: 'Balanced — Stability-forward',
    description: 'Design for change. APIs versioned. Services loosely coupled. Reliability is a first-class concern.',
    style: 'Production-grade thinking.',
    arch: 'Microservices · API gateway · Event-driven · 99.9% SLO targets',
    tradeoff: 'Slower to ship new features. Much easier to scale and maintain.',
    color: '#34d399',
    allocation: [{ name: 'Speed', value: 30 }, { name: 'Safety', value: 45 }, { name: 'Scale', value: 25 }],
  },
  // slider 70-100: Max Stability
  {
    range: [70, 100],
    label: 'High Stability / Max Scale',
    description: 'Systems thinking at scale. Redundancy everywhere. Formal runbooks. Architecture review for every change.',
    style: 'Bank-grade reliability.',
    arch: 'Distributed systems · Multi-region · Chaos engineering · SRE model',
    tradeoff: 'Near-zero downtime. High complexity, high cost, slow iteration.',
    color: '#22d3ee',
    allocation: [{ name: 'Speed', value: 10 }, { name: 'Safety', value: 55 }, { name: 'Scale', value: 35 }],
  },
]

function getOutcome(value) {
  return OUTCOMES.find(o => value >= o.range[0] && value <= o.range[1]) || OUTCOMES[1]
}

// Risk-reward scatter data
const SCATTER_DATA = [
  { x: 10, y: 85, label: 'Startup sprint' },
  { x: 25, y: 70, label: 'MVP launch' },
  { x: 45, y: 55, label: 'Growth phase' },
  { x: 65, y: 40, label: 'Scale-out' },
  { x: 85, y: 20, label: 'Enterprise ops' },
]

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-bg-elevated border border-bg-border rounded-lg px-3 py-2 text-xs">
        <p className="text-text-secondary">{payload[0]?.payload?.label}</p>
        <p className="text-text-primary font-mono">Risk: {payload[0]?.payload?.x}%</p>
        <p className="text-text-primary font-mono">Speed: {payload[0]?.payload?.y}%</p>
      </div>
    )
  }
  return null
}

export default function TradingDashboard() {
  const [slider, setSlider] = useState(50)
  const outcome = getOutcome(slider)

  const currentPoint = [{ x: slider, y: 100 - slider, label: 'Your position' }]

  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="section-label mb-2">Risk Path</p>
        <h2 className="text-2xl font-semibold text-text-primary mb-2">
          Engineering the trade-off
        </h2>
        <p className="text-text-secondary mb-10 max-w-xl">
          Every system sits somewhere on the spectrum. Move the slider and watch how the architecture evolves.
        </p>

        {/* KPI row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: 'APPROACH', value: outcome.label.split('—')[0].trim(), sub: outcome.style },
            { label: 'SPEED INDEX', value: `${outcome.allocation[0].value}%`, sub: 'iteration velocity' },
            { label: 'SAFETY INDEX', value: `${outcome.allocation[1].value}%`, sub: 'reliability margin' },
            { label: 'SCALE INDEX', value: `${outcome.allocation[2].value}%`, sub: 'growth ceiling' },
          ].map(kpi => (
            <motion.div
              key={kpi.label}
              layout
              className="card py-4"
              style={{ borderColor: `${outcome.color}30` }}
            >
              <p className="text-xs font-mono text-text-muted mb-1">{kpi.label}</p>
              <p className="text-lg font-semibold" style={{ color: outcome.color }}>{kpi.value}</p>
              <p className="text-xs text-text-muted mt-0.5">{kpi.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Slider card */}
          <div className="card">
            <div className="flex justify-between text-xs font-mono text-text-muted mb-4">
              <span>← Speed / Risk</span>
              <span>Stability / Scale →</span>
            </div>

            <div className="relative">
              <input
                type="range"
                min={0} max={100}
                value={slider}
                onChange={e => setSlider(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #f87171, #fbbf24 30%, #34d399 60%, #22d3ee)`,
                  accentColor: outcome.color,
                }}
              />
              <div
                className="absolute -top-7 text-xs font-mono px-2 py-0.5 rounded transition-all duration-150"
                style={{
                  left: `${slider}%`,
                  transform: 'translateX(-50%)',
                  color: outcome.color,
                  background: `${outcome.color}18`,
                }}
              >
                {slider}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={outcome.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-6 space-y-3"
              >
                <p className="font-medium text-text-primary">{outcome.label}</p>
                <p className="text-sm text-text-secondary leading-relaxed">{outcome.description}</p>
                <div className="rounded-lg p-3 border text-xs font-mono text-text-muted" style={{ borderColor: `${outcome.color}20`, background: `${outcome.color}08` }}>
                  {outcome.arch}
                </div>
                <p className="text-xs text-text-muted italic">{outcome.tradeoff}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Chart */}
          <div className="card">
            <p className="text-xs font-mono text-text-muted mb-4">RISK vs SPEED — Engineering landscape</p>
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a35" />
                <XAxis dataKey="x" type="number" domain={[0, 100]} tick={{ fill: '#5a5a70', fontSize: 10 }} label={{ value: 'Risk →', position: 'insideBottomRight', fill: '#5a5a70', fontSize: 10 }} />
                <YAxis dataKey="y" type="number" domain={[0, 100]} tick={{ fill: '#5a5a70', fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Scatter data={SCATTER_DATA} fill="#2a2a35" stroke="#3a3a48" strokeWidth={1} r={5} />
                <Scatter data={currentPoint} fill={outcome.color} stroke={outcome.color} r={8} />
              </ComposedChart>
            </ResponsiveContainer>
            <p className="text-xs text-text-muted mt-2 text-center">
              Your current position is highlighted
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
