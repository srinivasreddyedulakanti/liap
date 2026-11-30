import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const concepts = [
  {
    number: '01',
    title: 'Life Operating System™',
    subtitle: 'LOS — The Foundation',
    body: 'The overarching structure that helps you create clarity about what matters, direct energy intentionally, build consistent rhythm, and reflect regularly. The LOS turns your life from a reactive mode into a designed one.',
    accent: '#c9a84c',
  },
  {
    number: '02',
    title: 'Life Project Cycle™',
    subtitle: 'LPC — The Engine',
    body: 'At the centre of the system is a six-phase cycle: START · PLAN · ACT · REVIEW · CLOSE · RESET. Every meaningful effort in life moves through these phases — whether or not you name them.',
    accent: '#6b8c6b',
  },
  {
    number: '03',
    title: "Life's Way of Working™",
    subtitle: 'LWoW — The Discipline',
    body: 'Two people can have the same plan. Only one follows through. LWoW defines your personal pattern of execution — how you act when motivation drops, continue when conditions are imperfect, and sustain effort over time.',
    accent: '#9b9790',
  },
]

export default function Concepts() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="concepts" ref={ref} className="py-24 lg:py-36 section-padding bg-ink-900 relative overflow-hidden">
      {/* Subtle dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #c9a84c 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }} />
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #c9a84c 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 lg:mb-24"
        >
          <div className="chapter-pill mb-6" style={{ background: 'rgba(201, 168, 76, 0.1)', borderColor: 'rgba(201, 168, 76, 0.2)', color: '#c9a84c' }}>
            Core Concepts
          </div>
          <h2 className="display-text text-[clamp(2.2rem,5vw,3.8rem)] text-cream-50 max-w-xl">
            Three layers. One connected system.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {concepts.map(({ number, title, subtitle, body, accent }, i) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="bg-ink-900 p-8 lg:p-10 flex flex-col gap-6 hover:bg-ink-800 transition-colors duration-300 group"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] tracking-widest uppercase" style={{ color: accent }}>
                  Layer {number}
                </span>
                <div className="w-8 h-8 rounded-full border flex items-center justify-center transition-transform duration-300 group-hover:rotate-45"
                  style={{ borderColor: `${accent}40`, color: accent }}>
                  +
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl font-light text-cream-50 leading-tight mb-1">{title}</h3>
                <p className="font-mono text-[11px] tracking-widest uppercase" style={{ color: `${accent}80` }}>{subtitle}</p>
              </div>

              <p className="font-body text-[14px] text-ink-300 leading-relaxed flex-1">{body}</p>

              <div className="h-px w-full transition-all duration-500 group-hover:w-full"
                style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="font-display italic text-2xl lg:text-3xl text-cream-200 max-w-3xl mx-auto leading-relaxed font-light">
            "Motivation starts. Systems sustain."
          </p>
          <p className="mt-4 font-mono text-[11px] tracking-widest text-ink-500 uppercase">
            — Dr. Srinivas Reddy Edulakanti
          </p>
        </motion.div>
      </div>
    </section>
  )
}
