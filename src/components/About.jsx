import React from 'react'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] }
  })
}

export default function About() {
  return (
    <section id="about" className="py-28 md:py-36 bg-ivory/70 backdrop-blur-md relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute -right-32 top-0 w-96 h-96 rounded-full border border-gold/10 pointer-events-none" />
      <div className="absolute -right-20 top-8 w-64 h-64 rounded-full border border-gold/10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left */}
          <div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="section-label mb-5"
            >
              About the Book
            </motion.p>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={1}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-5xl font-medium text-ink leading-[1.1] mb-8"
            >
              Your life is already<br />
              <em className="text-gold">being managed.</em><br />
              The question is how.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={2}
              viewport={{ once: true }}
              className="text-charcoal/65 leading-relaxed mb-5 font-light"
            >
              Every day, time is being spent. Energy is being used. Decisions are being made. 
              That is not randomness — that is a system at work. The question is: are you running 
              it by default, or by design?
            </motion.p>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={3}
              viewport={{ once: true }}
              className="text-charcoal/65 leading-relaxed mb-8 font-light"
            >
              <em>Life Is a Project™</em> introduces the Life Operating System™ (LOS™) — a practical 
              framework drawn from decades of global project management and applied to the most 
              important project you will ever manage: your own life.
            </motion.p>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={4}
              viewport={{ once: true }}
              className="text-charcoal/65 leading-relaxed font-light"
            >
              Not a rigid method. Not corporate jargon. A simple, human way to see clearly, 
              decide consciously, and move forward — one intentional step at a time.
            </motion.p>
          </div>

          {/* Right — card grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: '◎', title: 'See Clearly', desc: 'Recognise the invisible projects already shaping your life — your career, health, relationships, and growth.' },
              { icon: '◈', title: 'Decide Consciously', desc: 'Move from reacting to urgency to leading with intention. From drift to direction.' },
              { icon: '◐', title: 'Act Consistently', desc: 'Use the Life Project Cycle™ to build momentum without burning out.' },
              { icon: '◑', title: 'Lead Fully', desc: 'Own the outcomes of every life domain with the clarity of a project manager.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                custom={i * 0.5 + 1}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 hover:shadow-md transition-shadow duration-300"
              >
                <div className="text-gold text-2xl mb-3">{item.icon}</div>
                <h3 className="font-serif text-base font-medium text-ink mb-2">{item.title}</h3>
                <p className="text-sm text-charcoal/60 leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          custom={2}
          viewport={{ once: true }}
          className="mt-20 pt-10 border-t border-warm flex flex-col md:flex-row gap-8 md:gap-0 md:items-center md:justify-between"
        >
          <p className="font-serif text-xl italic text-charcoal/50 max-w-lg">
            "This is not a book you finish. It is a system you come back to."
          </p>
          <div className="flex items-center gap-2">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="font-mono text-xs text-gold tracking-wider uppercase">Dr. Srinivas Reddy Edulakanti</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
