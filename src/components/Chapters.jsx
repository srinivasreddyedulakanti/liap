import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const parts = [
  {
    part: 'PART ONE',
    title: 'Frame the Mindset',
    subtitle: 'Chapters 1–4',
    color: 'bg-gold/8',
    chapters: [
      { n: '01', title: 'Every Life Is Already a Project', desc: 'Discover why your life already operates like a project — whether you see it or not. Meet Vishu, Abhi, and Vani as Srini reveals the structure hidden in everyday life.' },
      { n: '02', title: 'You Are the Project Manager of Your Life', desc: 'Ownership is not control — it is direction. This chapter makes visible the role you already hold and shows what happens when you start acting like the PM of your own life.' },
      { n: '03', title: 'The Life Operating System™', desc: 'Not an app. Not a planner. The LOS™ is a way of working that helps you live consciously. Without a system, life becomes effort without direction.' },
      { n: '04', title: 'Your Life Projects', desc: 'Identify the real projects running in your life right now — career, health, relationships, finances, personal growth — and learn how to work them in parallel without losing focus.' },
    ],
  },
  {
    part: 'PART TWO',
    title: 'The Life Project Cycle™',
    subtitle: 'Chapters 5–10',
    color: 'bg-sage/8',
    chapters: [
      { n: '05', title: 'START — Define What Truly Matters', desc: 'The moment a vague intention becomes a decision. Write your Life Project Charter and authorise the project consciously.' },
      { n: '06', title: 'PLAN — Design Your Life Roadmap', desc: 'Build a roadmap that can survive real life. Design for your hardest realistic week, not your best.' },
      { n: '07', title: 'ACT — Execute Without Burnout', desc: 'Action builds identity. Use Minimum Viable Action™ to keep momentum alive on the hardest days.' },
      { n: '08', title: 'REVIEW — Adjust Without Self-Judgment', desc: 'Ten minutes. Once a week. Five honest questions. That is enough to stay aligned and make intentional adjustments.' },
      { n: '09', title: 'CLOSE — Complete, Learn and Release', desc: 'Unclosed projects leak energy. Close every life project with intent — name what was done, what failed, and what to release.' },
      { n: '10', title: 'RESET — When Projects Stall or Fall Apart', desc: 'Not all life projects end as planned. RESET gives you a structured way to recover and re-enter the cycle wiser.' },
    ],
  },
  {
    part: 'PART THREE',
    title: 'Life Projects in Action',
    subtitle: 'Chapters 11–14',
    color: 'bg-sienna/8',
    chapters: [
      { n: '11', title: 'Foundation Life Projects', desc: 'The core domains that form the bedrock of your life — health, relationships, finances, and personal growth — and how to manage them simultaneously.' },
      { n: '12', title: 'Student Life Is a Project', desc: 'For Vishu and everyone navigating uncertainty: how to bring structure and intention to academics, career decisions, and the transition into adult life.' },
      { n: '13', title: 'Career Is a Multiphase Project', desc: 'Your career is not a single destination. It is a sequence of managed projects. Learn to navigate growth, transitions, and mid-career pivots with clarity.' },
      { n: '14', title: 'Parenting as a Long-Term Project', desc: 'For Vani and every working parent: a framework for managing one of the longest and most meaningful life projects — without losing yourself in the process.' },
    ],
  },
  {
    part: 'PART FOUR',
    title: 'AI Within the Life System™',
    subtitle: 'Chapters 15–17',
    color: 'bg-mist/20',
    chapters: [
      { n: '15', title: 'AI + Human Judgment', desc: 'Technology can accelerate thinking — but it cannot replace judgment. Learn to use AI as a thinking partner, not a replacement for conscious decision-making.' },
      { n: '16', title: 'Build Your Personal AI System™', desc: 'A practical guide to integrating AI tools into your Life Operating System — for research, planning, reflection, and decision support.' },
      { n: '17', title: 'Leading Life in an AI World', desc: 'In an era of rapid AI change, the human advantage is clarity, judgment, and intentional living. This chapter shows you how to lead — not just keep up.' },
    ],
  },
]

export default function Chapters() {
  const [openPart, setOpenPart] = useState(0)

  return (
    <section id="chapters" className="py-28 md:py-36 bg-ivory/70 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="section-label mb-5">Chapters Overview</p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-ink leading-[1.1]">
            17 chapters.<br />
            <em className="text-gold">Four complete parts.</em>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {parts.map((part, pi) => (
            <motion.div
              key={part.part}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: pi * 0.08 }}
              className={`rounded-2xl border border-warm overflow-hidden ${part.color}`}
            >
              {/* Header */}
              <button
                onClick={() => setOpenPart(openPart === pi ? -1 : pi)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left group"
              >
                <div className="flex items-baseline gap-4 md:gap-6">
                  <span className="font-mono text-xs text-gold/70 uppercase tracking-widest">{part.part}</span>
                  <h3 className="font-serif text-lg md:text-xl font-medium text-ink">{part.title}</h3>
                  <span className="hidden md:block font-mono text-xs text-charcoal/40">{part.subtitle}</span>
                </div>
                <span className={`text-gold/70 text-xl transition-transform duration-300 ${openPart === pi ? 'rotate-45' : ''}`}>+</span>
              </button>

              {/* Chapters */}
              <AnimatePresence>
                {openPart === pi && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-warm/50 border-t border-warm">
                      {part.chapters.map((ch) => (
                        <div key={ch.n} className="bg-cream/80 p-6">
                          <div className="flex items-start gap-4">
                            <span className="font-mono text-xs text-gold/60 pt-1 flex-shrink-0">Ch.{ch.n}</span>
                            <div>
                              <h4 className="font-serif text-base font-medium text-ink mb-2">{ch.title}</h4>
                              <p className="text-sm text-charcoal/55 leading-relaxed font-light">{ch.desc}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
