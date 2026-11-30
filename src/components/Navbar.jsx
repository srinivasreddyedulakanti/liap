import React, { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, BookOpen, Sparkles, Compass, User, Layers, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'

const navRoutes = [
  { label: 'Home', path: '/', icon: Compass },
  { label: 'Framework', path: '/framework', icon: Layers },
  { label: 'Chapters', path: '/chapters', icon: BookOpen },
  { label: 'AI System', path: '/ai-system', icon: Sparkles },
  { label: '30-Day Toolkit', path: '/toolkit', icon: Compass },
  { label: 'Author', path: '/author', icon: User },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Track scroll position for frosted background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile drawer on route change
  useEffect(() => {
    setOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  // Prevent scrolling when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md shadow-sm border-b border-gold/15 py-3'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Logo size="md" />

          {/* Desktop Nav Routes */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-navy-950/5 backdrop-blur-md px-3 py-1.5 rounded-full border border-gold/20">
            {navRoutes.map((r) => {
              const Icon = r.icon
              return (
                <NavLink
                  key={r.path}
                  to={r.path}
                  className={({ isActive }) =>
                    `px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-navy-950 text-gold shadow-sm font-semibold'
                        : 'text-navy-950/80 hover:text-navy-950 hover:bg-gold/15'
                    }`
                  }
                >
                  <Icon size={14} className="opacity-80" />
                  {r.label}
                </NavLink>
              )
            })}
          </nav>

          {/* Actions: Buy Book CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.amazon.in/dp/B0HRKKLXN2"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-amber-600 via-gold to-amber-500 text-navy-950 shadow-md shadow-gold/20 hover:shadow-lg hover:shadow-gold/30 hover:scale-[1.02] active:scale-95 transition-all duration-200"
            >
              <span>Buy on Amazon</span>
              <span className="text-[10px] bg-navy-950 text-gold-light px-1.5 py-0.2 rounded font-mono font-bold">₹299</span>
              <ArrowUpRight size={14} />
            </a>

            {/* Mobile Toggle */}
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden flex items-center justify-center p-2 rounded-xl bg-navy-950/5 hover:bg-navy-950/10 text-navy-950 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Sheet */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[60] bg-navy-950/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.4 }}
              className="fixed right-0 top-0 bottom-0 z-[70] flex flex-col bg-cream border-l border-gold/20 shadow-2xl"
              style={{ width: 'min(88vw, 360px)', height: '100dvh' }}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-5 border-b border-navy-950/10">
                <Logo size="sm" />
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-full hover:bg-navy-950/5 text-navy-950 transition-colors"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col px-5 py-6 gap-2 flex-1 overflow-y-auto">
                <div className="text-[10px] font-mono uppercase tracking-widest text-navy-950/40 px-3 mb-2">
                  Navigate Pages
                </div>
                {navRoutes.map((r, i) => {
                  const Icon = r.icon
                  return (
                    <motion.div
                      key={r.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.05, duration: 0.3 }}
                    >
                      <NavLink
                        to={r.path}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all ${
                            isActive
                              ? 'bg-navy-950 text-gold font-semibold shadow-sm'
                              : 'text-navy-950/80 hover:bg-navy-950/5'
                          }`
                        }
                      >
                        <div className="flex items-center gap-3">
                          <Icon size={18} className="opacity-75" />
                          <span>{r.label}</span>
                        </div>
                        <span className="text-xs font-mono opacity-40">→</span>
                      </NavLink>
                    </motion.div>
                  )
                })}
              </nav>

              {/* Book Purchase Drawer Card */}
              <div className="p-5 border-t border-navy-950/10 bg-ivory/60 flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs text-navy-950/70 font-mono">
                  <span>Paperback ₹299</span>
                  <span>Hardcase ₹499</span>
                </div>
                <a
                  href="https://www.amazon.in/dp/B0HRKKLXN2"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full text-center text-sm font-semibold rounded-xl py-3 bg-gradient-to-r from-amber-600 to-gold text-navy-950 shadow-md hover:shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <span>Buy on Amazon</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
