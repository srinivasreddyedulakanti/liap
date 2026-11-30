import React from 'react'
import { motion } from 'framer-motion'
import { RiBookOpenLine, RiArrowRightSLine } from 'react-icons/ri'

const excerpts = [
  {
    chapter: 'Before You Begin',
    text: 'Your life is already being managed. Not someday. Not when you are ready. Every day. Time is being spent. Energy is being used. Decisions are being made. That is not randomness. That is a system at work.',
  },
  {
    chapter: 'Chapter 2 — The Role That Changes Everything',
    text: 'In every professional project, one role determines whether effort turns into outcomes: The Project Manager. In life, that role already exists. It is not vacant. It has always been yours.',
  },
  {
    chapter: 'Chapter 8 — REVIEW',
    text: 'Motion and direction are not the same thing. Review does not ask: Am I doing enough? It asks: Am I still aligned with what I chose? That distinction changes everything.',
  },
  {
    chapter: 'One Final Thought',
    text: 'Tools do not change a life. Choosing to use them — on the right project, at the right moment, with honest intention — does. A life you are consciously leading.',
  },
]

export default function PdfPreview() {
  return (
    <section id="preview" className="py-28 md:py-36 bg-ivory/70 backdrop-blur-md relative overflow-hidden">
      {/* BG text */}
      <div className="absolute right-0 bottom-0 pointer-events-none select-none overflow-hidden">
        <span className="font-serif text-[25vw] font-bold text-warm/60 leading-none block translate-y-1/4 translate-x-1/4">
          LOS
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="section-label mb-5">Inside the Book</p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-ink leading-[1.1]">
            Words that stay<br />
            <em className="text-gold">with you.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {excerpts.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-7 relative group hover:shadow-lg hover:shadow-gold/5 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-5">
                <RiBookOpenLine size={14} className="text-gold/60" />
                <span className="font-mono text-[11px] text-gold/70 uppercase tracking-wider">{e.chapter}</span>
              </div>
              <p className="font-serif text-base md:text-lg italic text-charcoal/70 leading-relaxed">
                "{e.text}"
              </p>
              <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity">
                <RiArrowRightSLine className="text-gold/50" size={18} />
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  )
}
