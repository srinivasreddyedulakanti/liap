import React from 'react'
import { motion } from 'framer-motion'

const phases = [
  {
    phase: '01',
    code: 'START',
    title: 'Define What Truly Matters',
    desc: 'Authorise your life project consciously. Identify the purpose, success criteria, and stakeholders. Stop drifting into responsibilities you never chose.',
    tag: 'Initiation',
  },
  {
    phase: '02',
    code: 'PLAN',
    title: 'Design Your Life Roadmap',
    desc: 'Build a roadmap that can survive real life — not just your best week. Set milestones, manage constraints, and design for your hardest realistic day.',
    tag: 'Planning',
  },
  {
    phase: '03',
    code: 'ACT',
    title: 'Execute Without Burnout',
    desc: 'Use the Minimum Viable Action™ to keep momentum even on difficult days. Action builds identity. Your results reflect what you repeat, not what you intend.',
    tag: 'Execution',
  },
  {
    phase: '04',
    code: 'REVIEW',
    title: 'Adjust Without Self-Judgment',
    desc: 'Motion and direction are not the same thing. Weekly 10-minute reviews reveal whether you are aligned — so you can adjust without punishing yourself.',
    tag: 'Monitoring',
  },
  {
    phase: '05',
    code: 'CLOSE',
    title: 'Complete, Learn, and Release',
    desc: 'Unclosed projects linger — quietly consuming energy. Close every life project with intention: name what was done, what was learned, and what deserves a new start.',
    tag: 'Closure',
  },
]

export default function Timeline() {
  return (
    <section id="cycle" className="py-28 md:py-36 bg-ivory/70 backdrop-blur-md relative overflow-hidden">
      {/* Background text */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/4 pointer-events-none select-none">
        <span className="font-serif text-[18vw] font-bold text-warm leading-none">LPC</span>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="section-label mb-5">Life Project Cycle™</p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-ink leading-[1.1]">
            Five phases.<br />
            <em className="text-gold">One complete life project.</em>
          </h2>
        </motion.div>

        <div className="space-y-0">
          {phases.map((p, i) => (
            <motion.div
              key={p.code}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="grid grid-cols-[auto_1fr] gap-6 md:gap-10 group"
            >
              {/* Line + dot */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full border-2 border-gold/30 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300 flex items-center justify-center flex-shrink-0">
                  <span className="font-mono text-xs text-gold">{p.phase}</span>
                </div>
                {i < phases.length - 1 && (
                  <div className="w-[1px] flex-1 min-h-[3rem] bg-gradient-to-b from-gold/30 to-transparent my-1" />
                )}
              </div>

              {/* Content */}
              <div className={`pb-12 ${i === phases.length - 1 ? 'pb-0' : ''}`}>
                <div className="flex items-start gap-4 mb-2">
                  <span className="font-mono text-xs tracking-[0.2em] text-gold uppercase mt-1">{p.code}</span>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono border border-warm text-charcoal/40 uppercase tracking-wider">{p.tag}</span>
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-medium text-ink mb-3">{p.title}</h3>
                <p className="text-sm md:text-base text-charcoal/60 leading-relaxed font-light max-w-xl">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reset card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 rounded-2xl border border-gold/20 bg-gradient-to-r from-gold/5 to-transparent p-6 md:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
              <span className="text-gold font-mono text-xs">↺</span>
            </div>
            <div>
              <p className="font-mono text-xs text-gold uppercase tracking-widest mb-2">RESET · Chapter 10</p>
              <h4 className="font-serif text-lg font-medium text-ink mb-2">When Projects Stall or Fall Apart</h4>
              <p className="text-sm text-charcoal/60 font-light">Not all life projects end as planned. The RESET phase teaches you to recover without self-judgment — and re-enter the cycle with hard-won clarity.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
