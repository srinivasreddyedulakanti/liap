import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Globe, MapPin, Sparkles, Truck } from 'lucide-react'

const indiaBookstores = [
  {
    name: 'Notion Press',
    href: 'https://notionpress.com/in/read/the-life-operating-system-tm',
    badge: 'No Delivery Charges',
    highlight: true,
  },
  {
    name: 'Amazon India',
    href: 'https://amzn.in/d/05Hgv4pG',
  },
  {
    name: 'Flipkart',
    href: 'https://dl.flipkart.com/s/a7Vjh2uuuN',
  },
]

const internationalBookstores = [
  {
    name: 'Amazon Europe',
    href: 'https://amzn.eu/d/0atEgD1L',
  },
  {
    name: 'Amazon Global (.com)',
    href: 'https://a.co/d/01Usk7UD',
  },
]

export default function BookShowcase() {
  return (
    <section
      id="order"
      className="scroll-mt-24 py-20 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 rounded-3xl border border-gold/30 text-white shadow-2xl relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-gold/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Book 3D Mockup Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col items-center justify-center"
          >
            <div className="relative group max-w-sm w-full mx-auto">
              {/* Golden sunrise halo behind the book */}
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/30 via-gold/40 to-yellow-200/20 rounded-full blur-2xl transform scale-90 group-hover:scale-105 transition-transform duration-500" />

              {/* Photorealistic 3D Book Cover Mockup */}
              <img
                src="/book-3d.png"
                alt="The Life Operating System 3D Book Mockup by Dr. Srinivas Reddy Edulakanti"
                className="relative z-10 w-full h-auto drop-shadow-[0_25px_35px_rgba(0,0,0,0.6)] transform group-hover:-translate-y-2 group-hover:scale-[1.02] transition-all duration-500 animate-float"
              />

              {/* Verified Badge */}
              <div className="absolute -bottom-3 right-4 z-20 bg-navy-950 text-white px-4 py-2 rounded-xl border border-gold/40 shadow-xl flex items-center gap-2">
                <Sparkles size={16} className="text-gold" />
                <span className="text-xs font-mono font-bold text-gold-light">Official 3D Edition</span>
              </div>
            </div>
          </motion.div>

          {/* Book Details Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold-light text-xs font-mono uppercase tracking-wider mb-3">
              Book Specification
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-2 leading-tight">
              The Life Operating System™
            </h2>
            <p className="font-serif italic text-gold-light text-base sm:text-lg mb-6 font-light">
              Manage What Truly Matters — with Clarity, Structure, and Intent
            </p>

            <div className="space-y-3 mb-8 text-xs">
              {[
                { label: 'Author', value: 'Dr. Srinivas Reddy Edulakanti' },
                { label: 'Publisher', value: 'Notion Press (India · Singapore · Malaysia)' },
                { label: 'Format', value: '166 Pages · Creme Paper · 6" x 9"' },
                { label: 'Paperback Edition', value: 'ISBN 979-8-90451-395-5 · ₹299' },
                { label: 'Hardcase Edition', value: 'ISBN 979-8-90856-715-2 · ₹499' },
                { label: 'Amazon ASIN', value: 'B0HRKKLXN2 (Prime Delivery Available)' },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-baseline justify-between border-b border-white/10 pb-2">
                  <span className="font-mono text-gray-400 uppercase tracking-wider">{label}</span>
                  <span className="font-sans text-white font-medium text-right">{value}</span>
                </div>
              ))}
            </div>

            <blockquote className="border-l-2 border-gold pl-4 mb-8 bg-navy-900/60 p-4 rounded-r-2xl">
              <p className="font-serif text-sm italic text-gray-200 leading-relaxed">
                “You do not get to choose whether life behaves like a project. You only get to choose how consciously you lead it.”
              </p>
              <cite className="font-mono text-xs text-gold not-italic mt-1.5 block">— Chapter 1, Page 12</cite>
            </blockquote>

            {/* Online Bookstores – India & International */}
            <div className="space-y-5">
              {[
                {
                  heading: 'Online Bookstores – India',
                  icon: MapPin,
                  stores: indiaBookstores,
                },
                {
                  heading: 'Online Bookstores – International',
                  icon: Globe,
                  stores: internationalBookstores,
                },
              ].map(({ heading, icon: RegionIcon, stores }) => (
                <div key={heading}>
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-gold-light font-semibold mb-2.5">
                    <RegionIcon size={13} className="text-gold" />
                    <span>{heading}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {stores.map((store) => (
                      <a
                        key={store.href}
                        href={store.href}
                        target="_blank"
                        rel="noreferrer"
                        className={
                          store.highlight
                            ? 'px-5 py-2.5 rounded-full font-bold text-xs bg-gradient-to-r from-amber-500 via-gold to-yellow-400 text-navy-950 shadow-lg shadow-gold/25 hover:shadow-xl hover:scale-[1.03] active:scale-95 transition-all inline-flex items-center gap-2'
                            : 'px-4 py-2.5 rounded-full font-semibold text-xs text-white bg-white/10 hover:bg-white/15 border border-gold/30 hover:border-gold/60 transition-all inline-flex items-center gap-1.5'
                        }
                      >
                        <span>{store.name}</span>
                        {store.badge && (
                          <span className="inline-flex items-center gap-1 text-[10px] bg-navy-950 text-gold-light px-2 py-0.5 rounded-full font-mono font-bold">
                            <Truck size={10} />
                            {store.badge}
                          </span>
                        )}
                        <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
