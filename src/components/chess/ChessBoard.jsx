import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// FEN-like position: Sicilian Dragon after 9.Bc4
// 1=white pawn, -1=black pawn, 2=knight, -2=black knight, 3=bishop, -3=black bishop,
// 4=rook,-4=black rook, 5=queen,-5=black queen, 6=king,-6=black king
const PIECES = {
  1: '♙', '-1': '♟',
  2: '♘', '-2': '♞',
  3: '♗', '-3': '♝',
  4: '♖', '-4': '♜',
  5: '♕', '-5': '♛',
  6: '♔', '-6': '♚',
}

// Compact board: [row0..row7] where row0=rank8, piece code or 0
const BOARD = [
  [-4, 0, -3, -5, -6, 0, -2, -4],
  [-1, -1, -1, 0, -3, 0, -1, -1],
  [0, 0, -2, -1, 0, -1, 0, 0],
  [0, 0, 0, 0, -1, 0, 0, 0],
  [0, 0, 3, 1, 1, 0, 0, 0],
  [0, 0, 2, 0, 0, 2, 0, 0],
  [1, 1, 1, 0, 0, 1, 1, 1],
  [4, 0, 3, 5, 6, 0, 0, 4],
]

const MOVES = [
  {
    id: 'dxe5',
    fromRow: 4, fromCol: 3,
    toRow: 3, toCol: 4,
    type: 'aggressive',
    color: '#34d399',
    score: '+0.4',
    label: 'dxe5 — Pawn captures center pawn',
    pros: ['Wins material (pawn)', 'Creates possibility of Queen Exchange', 'Opens d-file for rook'],
    cons: ['Material can be taken back', 'Concedes some Center control'],
    parallel: 'In debugging: go straight for the root cause — accept the temporary complexity of wider scope.',
    puzzle: false,
  },
  {
    id: 'Bb5',
    fromRow: 4, fromCol: 2,
    toRow: 3, toCol: 1,
    type: 'positional',
    color: '#fbbf24',
    score: '+0.4',
    label: 'Bb5 — Pin the knight, increase pressure',
    pros: ['Pins enemy knight to queen', 'Forces awkward response', 'No material loss'],
    cons: ['Slower', 'Bishop can be kicked by a6'],
    parallel: 'In architecture: constrain the system first — add abstractions before refactoring internals.',
    puzzle: false,
  },
  {
    id: 'd5',
    fromRow: 4, fromCol: 3,
    toRow: 3, toCol: 3,
    type: 'dynamic',
    color: '#22d3ee',
    score: '+0.6',
    label: 'd5 — Pawn push',
    pros: ['Builds long-term attack', 'Space advantage', 'Structurally threatening'],
    cons: ['Delays development of other pieces', 'Commitment — hard to undo'],
    parallel: 'In system design: invest in scalability early — it costs now but pays back exponentially.',
    puzzle: false,
  },
]

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1']

export default function ChessBoard() {
  const [selectedMove, setSelectedMove] = useState(null)
  const [puzzleAnswer, setPuzzleAnswer] = useState(null)

  const isHighlighted = (row, col) =>
    MOVES.some(m =>
      (m.fromRow === row && m.fromCol === col) ||
      (m.toRow === row && m.toCol === col)
    )

  const getMoveForCell = (row, col) =>
    MOVES.find(m => m.toRow === row && m.toCol === col)

  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="section-label mb-2">Strategy Path</p>
        <h2 className="text-2xl font-semibold text-text-primary mb-2">
          Reading the position
        </h2>
        <p className="text-text-secondary mb-10 max-w-xl">
          Three candidate moves. Each has trade-offs. Click one to see the reasoning — and how it maps to engineering decisions.
        </p>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Board */}
          <div className="flex-shrink-0">
            <div className="flex gap-2">
              {/* Rank labels */}
              <div className="flex flex-col">
                {RANKS.map(r => (
                  <div key={r} className="w-5 h-10 flex items-center justify-center text-xs font-mono text-text-muted">{r}</div>
                ))}
              </div>

              <div>
                <div
                  className="grid border border-bg-border rounded-lg overflow-hidden"
                  style={{ gridTemplateColumns: 'repeat(8, 40px)', gridTemplateRows: 'repeat(8, 40px)' }}
                >
                  {BOARD.map((row, ri) =>
                    row.map((piece, ci) => {
                      const isLight = (ri + ci) % 2 === 0
                      const move = getMoveForCell(ri, ci)
                      const isFrom = MOVES.some(m => m.fromRow === ri && m.fromCol === ci)
                      const isSelected = selectedMove && (
                        (selectedMove.fromRow === ri && selectedMove.fromCol === ci) ||
                        (selectedMove.toRow === ri && selectedMove.toCol === ci)
                      )

                      return (
                        <div
                          key={`${ri}-${ci}`}
                          onClick={() => move && setSelectedMove(move)}
                          className="relative flex items-center justify-center text-xl transition-all duration-200"
                          style={{
                            background: isSelected
                              ? `${selectedMove.color}22`
                              : isLight ? '#1e1e28' : '#151520',
                            cursor: move ? 'pointer' : 'default',
                          }}
                        >
                          {/* Piece */}
                          {piece !== 0 && (
                            <span
                              className="select-none leading-none"
                              style={{
                                color: piece > 0 ? '#f0f0f5' : '#6060a0',
                                textShadow: piece > 0 ? '0 1px 3px rgba(0,0,0,0.8)' : 'none',
                                fontSize: '22px',
                              }}
                            >
                              {PIECES[piece]}
                            </span>
                          )}

                          {/* Move target dot */}
                          {move && (
                            <motion.div
                              className="absolute inset-0 flex items-center justify-center"
                              animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
                              transition={{ duration: 1.8, repeat: Infinity }}
                            >
                              <div
                                className="w-5 h-5 rounded-full border-2 opacity-80"
                                style={{ borderColor: move.color, background: `${move.color}30` }}
                              />
                            </motion.div>
                          )}
                        </div>
                      )
                    })
                  )}
                </div>

                {/* File labels */}
                <div className="flex mt-1 ml-0" style={{ paddingLeft: 0 }}>
                  {FILES.map(f => (
                    <div key={f} className="w-10 text-center text-xs font-mono text-text-muted">{f}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Move buttons below board */}
            <div className="flex gap-2 mt-5">
              {MOVES.map(m => (
                <button
                  key={m.id}
                  onClick={() => setSelectedMove(selectedMove?.id === m.id ? null : m)}
                  className="flex-1 py-2 px-3 rounded-lg text-sm font-mono font-medium transition-all duration-200 border"
                  style={{
                    borderColor: selectedMove?.id === m.id ? m.color : '#2a2a35',
                    background: selectedMove?.id === m.id ? `${m.color}18` : '#15151a',
                    color: selectedMove?.id === m.id ? m.color : '#9090a8',
                  }}
                >
                  {m.id}
                </button>
              ))}
            </div>
          </div>

          {/* Reasoning panel */}
          <div className="flex-1 min-h-[420px]">
            <AnimatePresence mode="wait">
              {selectedMove ? (
                <motion.div
                  key={selectedMove.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.3 }}
                  className="card h-full"
                  style={{ borderColor: `${selectedMove.color}40` }}
                >
                  <div className="flex items-start justify-between mb-5">
                    <div>
                      <h3 className="font-semibold text-text-primary text-lg">{selectedMove.label}</h3>
                      <span className="text-xs font-mono text-text-muted capitalize">{selectedMove.type} approach</span>
                    </div>
                    <div
                      className="text-sm font-mono font-bold px-3 py-1 rounded-lg"
                      style={{ color: selectedMove.color, background: `${selectedMove.color}18` }}
                    >
                      {selectedMove.score}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-5">
                    <div>
                      <p className="text-xs font-mono text-accent-green mb-2">PROS</p>
                      <ul className="space-y-1.5">
                        {selectedMove.pros.map(p => (
                          <li key={p} className="flex items-start gap-2 text-sm text-text-secondary">
                            <span className="text-accent-green mt-0.5 flex-shrink-0">+</span>{p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-mono text-red-400 mb-2">CONS</p>
                      <ul className="space-y-1.5">
                        {selectedMove.cons.map(c => (
                          <li key={c} className="flex items-start gap-2 text-sm text-text-secondary">
                            <span className="text-red-400 mt-0.5 flex-shrink-0">−</span>{c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div
                    className="rounded-lg p-4 border"
                    style={{ background: `${selectedMove.color}0a`, borderColor: `${selectedMove.color}25` }}
                  >
                    <p className="text-xs font-mono mb-2" style={{ color: selectedMove.color }}>
                      DEVELOPER PARALLEL
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed">{selectedMove.parallel}</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center card border-dashed text-center"
                >
                  <div className="text-5xl mb-4 opacity-30">♟</div>
                  <p className="text-text-muted text-sm">Click a pulsing move dot or a move button to see the reasoning</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
