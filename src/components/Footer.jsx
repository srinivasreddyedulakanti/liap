import React from 'react'
import { Link } from 'react-router-dom'
import { RiMailLine, RiGlobalLine, RiBookOpenLine, RiMapPinLine } from 'react-icons/ri'
import Logo from './Logo'

const footerLinks = {
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'The Framework', path: '/framework' },
    { label: 'Book & Chapters', path: '/chapters' },
    { label: 'AI System & Guardrails', path: '/ai-system' },
    { label: '30-Day Project Toolkit', path: '/toolkit' },
    { label: 'About Dr. Srinivas', path: '/author' },
  ],
  concepts: [
    { label: 'Life Operating System™ (LOS™)', path: '/framework#los' },
    { label: 'Life Project Cycle™ (LPC™)', path: '/framework#lpc' },
    { label: 'Life\'s Way of Working™ (LWoW™)', path: '/framework#lwow' },
    { label: 'Minimum Viable Action™ (MVA™)', path: '/framework#mva' },
    { label: 'The Reflection Loop™', path: '/framework#reflection' },
    { label: 'Life Projects Portfolio™', path: '/framework#portfolio' },
  ],
  bookInfo: [
    { label: 'Title', value: 'The Life Operating System™' },
    { label: 'Author', value: 'Dr. Srinivas Reddy Edulakanti' },
    { label: 'Publisher', value: 'Notion Press (India · Singapore · Malaysia)' },
    { label: 'Amazon ASIN', value: 'B0HRKKLXN2' },
    { label: 'Paperback ISBN', value: '979-8-90451-395-5' },
    { label: 'Hardcase ISBN', value: '979-8-90856-715-2' },
    { label: 'Pages / Format', value: '166 Pages · Creme Paper · 6" x 9"' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white border-t border-gold/20 pt-16 pb-12 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-gold/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand & Mission (2 cols on lg) */}
          <div className="lg:col-span-2">
            <Logo isDark={true} size="md" />
            <p className="text-sm text-gray-300 font-light mt-5 leading-relaxed max-w-sm">
              <strong className="text-white font-medium">The Life Operating System™</strong> introduces a practical framework 
              drawn from decades of enterprise project leadership and applied to the most important project you will ever manage: 
              your own life.
            </p>
            <p className="font-serif italic text-gold text-sm mt-3">
              "Every life is a project. Manage it with intent."
            </p>

            {/* Quick Contact & Location */}
            <div className="mt-6 space-y-2.5 text-xs text-gray-300">
              <a
                href="mailto:srinivasreddy.edulakanti@gmail.com"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <RiMailLine size={15} className="text-gold" />
                <span>srinivasreddy.edulakanti@gmail.com</span>
              </a>
              <a
                href="https://www.liap.org"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <RiGlobalLine size={15} className="text-gold" />
                <span>www.liap.org</span>
              </a>
              <div className="flex items-center gap-2 text-gray-400">
                <RiMapPinLine size={15} className="text-gold/70" />
                <span>Hyderabad, India</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-gold mb-4 font-semibold">
              Explore Pages
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {footerLinks.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-gold transition-colors duration-150 inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Frameworks */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-gold mb-4 font-semibold">
              Frameworks & Tools
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {footerLinks.concepts.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="hover:text-gold transition-colors duration-150 inline-block py-0.5 text-xs"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Book Edition Info */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-gold mb-4 font-semibold">
              Book Specification
            </h4>
            <div className="space-y-2.5 text-xs text-gray-300">
              {footerLinks.bookInfo.map((info) => (
                <div key={info.label} className="border-b border-white/5 pb-1">
                  <span className="text-gray-400 block text-[10px] uppercase font-mono">{info.label}</span>
                  <span className="text-white font-medium">{info.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legal & Trademark Banner */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-400 font-mono">
          <p>© 2026 Dr. Srinivas Reddy Edulakanti. All rights reserved.</p>
          <p className="text-center md:text-right text-gray-400">
            The Life Operating System™ · Life Project Cycle™ · Life’s Way of Working™ · Life Is a Project™ · Minimum Viable Action™
          </p>
        </div>
      </div>
    </footer>
  )
}
