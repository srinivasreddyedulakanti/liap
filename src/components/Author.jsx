import React from 'react'
import { motion } from 'framer-motion'
import { RiGlobalLine, RiMailLine } from 'react-icons/ri'
import { Shield, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const credentials = [
  'Indian Air Force Veteran',
  'PMI Certified Program Management Practitioner (PMP/PgMP)',
  'Chief Technology Officer & AI-Digital Transformation Leader',
  'Nearly 3 Decades of Global Enterprise Experience',
  'Aerospace · BFSI · Manufacturing · Technology Services',
]

export default function Author() {
  return (
    <section id="author" className="py-24 bg-ivory border-t border-gold/20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Author Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group max-w-xs w-full">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-600 via-gold to-yellow-300 rounded-3xl transform rotate-2 group-hover:rotate-0 transition-transform duration-500 blur-sm opacity-60"></div>
              
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-navy-950">
                <img
                  src="/author.jpg"
                  alt="Dr. Srinivas Reddy Edulakanti"
                  className="w-full h-auto object-cover object-top aspect-[4/5] hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="absolute -bottom-3 left-4 z-20 bg-navy-950 text-white px-3.5 py-1.5 rounded-xl border border-gold/30 shadow-lg flex items-center gap-1.5">
                <Shield size={14} className="text-gold" />
                <span className="text-[11px] font-mono font-bold text-gold-light">Indian Air Force Veteran</span>
              </div>
            </div>
          </motion.div>

          {/* Author Bio */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <p className="section-label mb-2">The Author</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-950 leading-tight mb-2">
              Dr. Srinivas <br />
              <em className="text-gold-dark font-normal">Reddy Edulakanti</em>
            </h2>
            <p className="font-mono text-xs text-navy-950/60 uppercase tracking-widest mb-6 font-semibold">
              The Mind Behind The Life Operating System™
            </p>

            <div className="space-y-4 mb-8 text-navy-950/75 text-sm sm:text-base leading-relaxed font-light">
              <p>
                Dr. Srinivas Reddy Edulakanti is an Indian Air Force veteran, global technology leader, 
                and transformation strategist with nearly three decades of experience leading enterprise-scale 
                transformation initiatives across aerospace, manufacturing, BFSI, and global technology services.
              </p>
              <p>
                A PMI-certified project and program management practitioner, he observed a fundamental paradox: 
                while organizations invest in structured systems to navigate complex projects, individuals often navigate 
                the only life they will ever have on reactive default.
              </p>
            </div>

            {/* Credentials Badges */}
            <div className="space-y-2 mb-8">
              {credentials.map((c) => (
                <div key={c} className="flex items-center gap-2 text-xs text-navy-950 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0"></span>
                  <span>{c}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/author"
                className="px-6 py-3 rounded-full font-semibold text-xs bg-navy-950 text-white hover:bg-navy-900 transition-all flex items-center gap-2 shadow-sm"
              >
                <span>Read Full Biography & Journey</span>
                <ArrowRight size={14} className="text-gold" />
              </Link>
              <a
                href="mailto:srinivasreddy.edulakanti@gmail.com"
                className="text-xs font-mono text-navy-950/60 hover:text-gold-dark transition-colors"
              >
                srinivasreddy.edulakanti@gmail.com
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
