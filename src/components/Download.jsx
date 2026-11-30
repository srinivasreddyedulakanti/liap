import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { RiDownloadLine, RiCheckLine } from 'react-icons/ri'

export default function Download() {
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <section id="download" className="py-28 md:py-40 bg-ink relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-sage/5 blur-3xl" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs><pattern id="g2" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/></pattern></defs>
          <rect width="100%" height="100%" fill="url(#g2)" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label text-gold mb-6">Start Today</p>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium text-cream leading-[0.95] mb-6">
            Your life is already<br />
            <em className="text-gold">a project.</em>
          </h2>
          <p className="text-cream/50 text-lg font-light max-w-xl mx-auto mb-12">
            The only question is whether you will lead it by default — or by design. Download the 
            complete book free and begin your first conscious life project today.
          </p>

          {!submitted ? (
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-10"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 px-5 py-3.5 rounded-full bg-white/8 border border-white/15 text-cream placeholder:text-cream/30 text-sm focus:outline-none focus:border-gold/60 transition-colors"
              />
              <button
                type="submit"
                className="px-7 py-3.5 bg-gold text-ink rounded-full text-sm font-medium hover:bg-cream transition-all duration-300 flex items-center gap-2 justify-center"
              >
                <RiDownloadLine size={15} />
                Get Free PDF
              </button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto mb-10 p-6 rounded-2xl border border-gold/25 bg-gold/8"
            >
              <div className="flex items-center gap-3 justify-center mb-3">
                <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                  <RiCheckLine className="text-gold" size={16} />
                </div>
                <p className="font-serif text-base text-cream">Check your email for the download link.</p>
              </div>
              <p className="font-mono text-xs text-cream/40 text-center">Your journey begins here.</p>
            </motion.div>
          )}

          <p className="font-mono text-xs text-cream/25 mb-12">No spam. No subscription. Just the book.</p>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-3">
            {[
              '118 Pages',
              '17 Chapters',
              'LOS™ System',
              'Life Project Cycle™',
              '30-Day Practice',
              'AI Integration',
            ].map((f) => (
              <span key={f} className="px-4 py-1.5 rounded-full border border-white/10 text-cream/40 text-xs font-mono">
                {f}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
