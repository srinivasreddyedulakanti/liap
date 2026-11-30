import React from 'react'
import { motion } from 'framer-motion'

const concepts = [
  {
    code: 'LOS™',
    title: 'Life Operating System™',
    desc: 'The overarching structure that governs how you manage your entire life. Not an app or a planner — a conscious way of working that helps every small action compound into meaningful outcomes.',
    color: 'from-gold/10 to-gold/5',
  },
  {
    code: 'LPC™',
    title: 'Life Project Cycle™',
    desc: 'A repeatable five-phase cycle — START, PLAN, ACT, REVIEW, CLOSE — adapted from world-class project management into a human-scale rhythm for any life project.',
    color: 'from-sage/10 to-sage/5',
  },
  {
    code: 'LWoW™',
    title: "Life's Way of Working™",
    desc: 'The personal habits, rhythms, and decision-making patterns that determine how consistently you sustain progress. Your LWoW™ is what separates intention from outcome.',
    color: 'from-sienna/10 to-sienna/5',
  },
]

export default function CoreConcepts() {
  return (
    <section id="concepts" className="py-28 md:py-36 bg-cream/70 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-label mb-5"
          >
            Core Framework
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-serif text-4xl md:text-5xl font-medium text-ink leading-[1.1] max-w-xl"
          >
            Three proprietary systems.<br />
            <em className="text-gold">One integrated life.</em>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {concepts.map((c, i) => (
            <motion.div
              key={c.code}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className={`relative rounded-3xl bg-gradient-to-b ${c.color} border border-warm p-8 group hover:shadow-lg hover:shadow-gold/5 transition-all duration-500`}
            >
              <div className="font-mono text-xs tracking-[0.2em] text-gold/70 mb-6 uppercase">{c.code}</div>
              <h3 className="font-serif text-xl font-medium text-ink mb-4 leading-snug">{c.title}</h3>
              <p className="text-sm text-charcoal/60 leading-relaxed font-light">{c.desc}</p>
              <div className="absolute bottom-8 right-8 w-8 h-8 rounded-full border border-gold/20 flex items-center justify-center group-hover:border-gold/60 transition-colors duration-300">
                <span className="text-gold/40 group-hover:text-gold text-sm transition-colors">→</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Framework overview block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 rounded-3xl bg-ink text-cream p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <svg width="100%" height="100%"><defs><pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="white"/></pattern></defs><rect width="100%" height="100%" fill="url(#dots)"/></svg>
          </div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <div className="flex-1">
              <p className="section-label text-gold mb-3">The Insight</p>
              <p className="font-serif text-xl md:text-2xl font-medium leading-snug">
                If systems are essential to manage projects… and life is more complex than any project… then why are we managing life without a system?
              </p>
            </div>
            <div className="flex-shrink-0">
              <button
                onClick={() => document.querySelector('#chapters')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3 border border-cream/20 rounded-full text-sm font-medium hover:bg-cream/70 backdrop-blur-md hover:text-ink transition-all duration-300"
              >
                See All Chapters →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
