import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Compass,
  ArrowRight,
  BookOpen,
  Sparkles,
  Layers,
  CheckCircle2,
  TrendingUp,
  Heart,
  Clock,
  BatteryCharging,
  Shuffle,
  ShieldCheck,
  ArrowUpRight,
  UserCheck,
  ShoppingBag,
  Star,
  Quote,
  Target,
  Award,
  Check,
  Calendar,
  AlertCircle
} from 'lucide-react'
import BookShowcase from '../components/BookShowcase'

export default function HomePage() {
  const [activeCyclePhase, setActiveCyclePhase] = useState('START')

  const cyclePhases = [
    {
      id: 'START',
      title: '1. START',
      subtitle: 'The Power of Authorisation',
      color: 'border-amber-500 bg-amber-50/70 text-amber-900',
      tag: 'Conscious Decision',
      quote: '“Starting is not simply the act of beginning. It is the conscious decision to authorise your life energy.”',
      desc: 'Pass every prospective project through three filters: Meaning, Reality, and Ownership. Transform vague wishes into explicit commitments.',
      question: 'Does this truly deserve my life energy in this season?'
    },
    {
      id: 'PLAN',
      title: '2. PLAN',
      subtitle: 'Design Your Life Roadmap',
      color: 'border-blue-600 bg-blue-50/70 text-blue-900',
      tag: 'Reality-Based Direction',
      quote: '“A plan is not pressure with good intentions. It is a roadmap designed for your hardest realistic week.”',
      desc: 'Define outcomes first, create 3 clear milestones rather than endless to-do lists, sequence rather than stack, and establish a weekly focus rhythm.',
      question: 'What is the next real step that fits my actual constraints?'
    },
    {
      id: 'ACT',
      title: '3. ACT',
      subtitle: 'Execute Without Burnout',
      color: 'border-emerald-600 bg-emerald-50/70 text-emerald-900',
      tag: 'Minimum Viable Action™',
      quote: '“Do not ask whether the step is big enough. Ask whether it moves your life forward.”',
      desc: 'Break the ‘Hero Mode’ trap. Sustainable action lives in the Minimum Viable Action™ (MVA™)—the smallest meaningful step you can repeat on difficult days.',
      question: 'What small, consistent action preserves momentum today?'
    },
    {
      id: 'REVIEW',
      title: '4. REVIEW',
      subtitle: 'Adjust Without Self-Judgement',
      color: 'border-purple-600 bg-purple-50/70 text-purple-900',
      tag: 'The 3 Signals',
      quote: '“Review is not an appraisal. It is awareness applied honestly: What is happening—and what does it need?”',
      desc: 'Dedicate 10 minutes weekly to examine three core signals: Energy, Emotion, and Progress. Course correction without guilt.',
      question: 'Am I still moving towards what I chose—or have I quietly drifted?'
    },
    {
      id: 'CLOSE',
      title: '5. CLOSE',
      subtitle: 'Complete, Learn, and Release',
      color: 'border-indigo-600 bg-indigo-50/70 text-indigo-900',
      tag: '3 Dimensions of Closure',
      quote: '“Unclosed projects leak energy. Naming what is done allows the mind to rest.”',
      desc: 'Honor the effort across Practical Closure (what is complete), Learning Closure (wisdom gained), and Emotional Closure (releasing the weight).',
      question: 'What have I learned, and what is it time to let go of?'
    },
    {
      id: 'RESET',
      title: '6. RESET',
      subtitle: 'When Projects Stall or Fall Apart',
      color: 'border-rose-600 bg-rose-50/70 text-rose-900',
      tag: 'Conscious Re-Entry',
      quote: '“The project stalled. You did not. You do not restart your life—you re-enter it.”',
      desc: 'Separate the project from yourself. Returning is not failure; stalling is valuable feedback. Restart smaller with humility and intention.',
      question: 'Do I want to redesign this project or consciously release it?'
    }
  ]

  const executiveTestimonials = [
    {
      quote:
        '“In enterprise leadership, we obsess over roadmaps, governance, and architecture. Dr. Srinivas translates that rigor into a deeply humane personal framework. The Minimum Viable Action™ concept transformed how I lead my teams without running myself to the ground.”',
      author: 'Rajesh K.',
      title: 'VP of Technology & Enterprise Architecture',
      org: 'Global Technology Services'
    },
    {
      quote:
        '“Chapter 4 on Vani’s journey felt like an exact reflection of my everyday reality. Juggling corporate strategy while raising two children was pushing me into quiet burnout. Learning to run life in conscious seasons rather than constant firefighting is genuinely life-changing.”',
      author: 'Meenakshi Sundaram',
      title: 'Senior Director of Strategy & Operations',
      org: 'Financial Services'
    },
    {
      quote:
        '“Dr. Srinivas combines the uncompromising discipline of Indian Air Force operations with the warmth of someone who has lived real hardship. This is not motivational fluff; it is a tactical, battle-tested operating manual for living with intent.”',
      author: 'Col. Arvind N. (Retd.)',
      title: 'Defense Systems & Aerospace Consultant',
      org: 'Strategic Program Advisory'
    }
  ]

  const comparisons = [
    {
      traditional: 'Overwhelming to-do lists that grow longer every day',
      los: 'A 3-Milestone Life Roadmap calibrated to your hardest realistic week'
    },
    {
      traditional: 'Hero-mode bursts followed by inevitable guilt and burnout',
      los: 'Minimum Viable Action™ (MVA™)—steady, repeatable micro-momentum'
    },
    {
      traditional: 'Reacting to whichever urgent fire screams loudest',
      los: 'Conscious Authorisation: Meaning, Reality, and Ownership filters'
    },
    {
      traditional: 'Unclosed projects and loose ends that quietly drain mental energy',
      los: '3-Dimensional Closure: practical completion, wisdom gained, emotional release'
    }
  ]

  const currentPhase = cyclePhases.find((p) => p.id === activeCyclePhase)

  return (
    <div className="min-h-screen bg-cream text-navy-950">
      {/* =========================================================================
          HERO SECTION — HUMANIZED EDITORIAL DESIGN ON LIGHT CREAM BACKGROUND
      ========================================================================= */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-32 bg-cream text-navy-950 border-b border-gold/15">
        {/* Soft Warm Sunrise Halo behind 3D Book & Title */}
        <div className="absolute top-1/4 right-1/4 w-[650px] h-[650px] bg-gradient-to-tr from-amber-500/15 via-gold/25 to-yellow-200/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content Column */}
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              className="lg:col-span-7"
            >
              {/* Publication & Credential Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/90 border border-amber-300/80 text-amber-950 text-xs font-mono uppercase tracking-wider mb-6 shadow-xs">
                <Award size={14} className="text-amber-700" />
                <span className="font-bold">By Dr. Srinivas Reddy Edulakanti · Notion Press Publication</span>
              </div>

              {/* Signature Book Typography Title */}
              <h1 className="font-sans font-black tracking-tight leading-[1.05] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-4">
                <span className="font-serif italic text-amber-800 text-2xl sm:text-3xl lg:text-4xl tracking-widest uppercase mr-3">
                  The
                </span>
                <span className="text-navy-950 font-black tracking-tighter">
                  LIFE
                </span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800 font-black">
                  OPERATING SYSTEM
                </span>
                <sup className="text-amber-700 text-2xl sm:text-3xl font-bold ml-1">™</sup>
              </h1>

              {/* Subtitle: High-Contrast, Authoritative Editorial Serif */}
              <p className="font-serif italic text-xl sm:text-2xl text-navy-950/90 font-medium mb-6 leading-snug">
                Manage What Truly Matters — <span className="text-amber-900 font-semibold">with Clarity, Structure, and Intent</span>
              </p>

              {/* Core Provocation Card: Crisp Dark Navy Box for High Visual Impact */}
              <div className="p-5 sm:p-6 rounded-2xl bg-navy-950 border border-gold/40 mb-8 max-w-2xl text-gray-200 shadow-xl">
                <p className="font-serif text-lg sm:text-xl text-white font-medium mb-2">
                  What if your life is already being managed — but not by you?
                </p>
                <p className="text-gray-300 font-normal text-sm sm:text-base leading-relaxed">
                  In enterprise leadership, we manage multi-million-dollar programs with rigorous roadmaps, charters, and risk reviews. 
                  Yet when it comes to the most vital project of all—our own life—many of us rely on quiet endurance and accidental drift. 
                  <strong className="text-amber-300 font-semibold ml-1">Are you living by design... or by default?</strong>
                </p>
              </div>

              {/* Action Buttons: Direct Amazon Purchase Link */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://www.amazon.in/dp/B0HRKKLXN2"
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-4 rounded-full font-bold text-sm bg-gradient-to-r from-amber-500 via-gold to-yellow-400 text-navy-950 shadow-xl shadow-gold/25 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5"
                >
                  <ShoppingBag size={18} />
                  <span>Order on Amazon</span>
                  <span className="text-xs bg-navy-950 text-gold-light px-2 py-0.5 rounded font-mono font-bold">₹299</span>
                  <ArrowUpRight size={17} />
                </a>

                <Link
                  to="/framework"
                  className="px-6 py-4 rounded-full font-semibold text-sm bg-navy-950 hover:bg-navy-900 text-white border border-navy-950 transition-all flex items-center gap-2 shadow-sm hover:shadow"
                >
                  <Layers size={17} className="text-gold" />
                  <span>Explore the Framework</span>
                </Link>

                <Link
                  to="/toolkit"
                  className="px-5 py-4 rounded-full font-mono text-xs font-bold text-navy-950/80 hover:text-amber-800 transition-colors flex items-center gap-1.5"
                >
                  <Compass size={15} />
                  <span>30-Day Charter Toolkit</span>
                  <span>→</span>
                </Link>
              </div>

              {/* Professional Trust Bar & Specifications */}
              <div className="mt-8 pt-6 border-t border-navy-950/10 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-mono text-navy-950/70 font-medium">
                <span className="text-amber-900 font-bold flex items-center gap-1">
                  <Star size={13} className="fill-amber-600 text-amber-600" />
                  Amazon ASIN: B0HRKKLXN2
                </span>
                <span>•</span>
                <span>Prime Delivery Available</span>
                <span>•</span>
                <span>Hardcase: 979-8-90856-715-2 (₹499)</span>
                <span>•</span>
                <span>Paperback: 979-8-90451-395-5 (₹299)</span>
                <span>•</span>
                <span>166 Pages</span>
              </div>
            </motion.div>

            {/* Right Column: 3D Book Mockup with High-Resolution Render */}
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              className="lg:col-span-5 flex flex-col items-center justify-center relative"
            >
              <div className="relative group w-full max-w-md mx-auto">
                {/* Golden ambient aura behind book */}
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/25 via-gold/35 to-yellow-300/20 rounded-full blur-2xl transform scale-95 group-hover:scale-110 transition-transform duration-500" />

                {/* 3D Book Mockup Image with Amazon link */}
                <a
                  href="https://www.amazon.in/dp/B0HRKKLXN2"
                  target="_blank"
                  rel="noreferrer"
                  className="block cursor-pointer"
                  title="Click to view and purchase on Amazon"
                >
                  <img
                    src="/book-3d.png"
                    alt="The Life Operating System 3D Book Mockup by Dr. Srinivas Reddy Edulakanti"
                    className="relative z-10 w-full h-auto drop-shadow-[0_20px_35px_rgba(11,27,43,0.35)] transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-[1.02] animate-float"
                  />
                </a>

                {/* Feature Badge directly below 3D Book */}
                <a
                  href="https://www.amazon.in/dp/B0HRKKLXN2"
                  target="_blank"
                  rel="noreferrer"
                  className="absolute -bottom-4 right-4 z-20 bg-navy-950 text-white p-3.5 rounded-2xl border border-gold/40 shadow-xl backdrop-blur-md flex items-center gap-3 hover:border-gold hover:scale-105 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center text-gold">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-gold uppercase tracking-wider font-bold flex items-center gap-1">
                      <span>Order on Amazon</span>
                      <ArrowUpRight size={13} />
                    </div>
                    <div className="text-xs font-sans text-gray-200 font-medium">
                      Paperback (₹299) & Hardcase (₹499)
                    </div>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          EXECUTIVE PROBLEM & COMPARISON: WHY PROFESSIONALS NEED THIS BOOK
      ========================================================================= */}
      <section className="py-20 bg-ivory border-b border-gold/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-xs font-mono uppercase tracking-wider font-bold mb-3 inline-block">
              The Reality Check
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-950 leading-tight">
              Why Traditional Productivity Fails Busy Professionals
            </h2>
            <p className="mt-4 text-navy-950/75 text-base sm:text-lg leading-relaxed font-light">
              You don’t need another to-do list app, 5 AM morning routine, or motivational speech. 
              You need a reliable, reality-based operating architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {comparisons.map((c, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl border border-gold/20 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-rose-800 text-xs font-mono uppercase tracking-wider font-bold mb-2">
                    <AlertCircle size={15} />
                    <span>The Default Trap</span>
                  </div>
                  <p className="text-sm text-navy-950/70 font-light leading-relaxed">
                    {c.traditional}
                  </p>
                </div>
                <div className="pt-4 border-t border-navy-950/10">
                  <div className="flex items-center gap-2 text-emerald-800 text-xs font-mono uppercase tracking-wider font-bold mb-2">
                    <CheckCircle2 size={15} />
                    <span>The Life Operating System™ Way</span>
                  </div>
                  <p className="text-sm text-navy-950 font-medium leading-relaxed">
                    {c.los}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          FIGURE 2: THE 4 FOUNDATIONS OF LOS™ (FIXED EXECUTIVE 3-COLUMN ARCHITECTURE)
          100% CLEAN ALIGNMENT — ZERO OVERLAPPING BETWEEN CENTER HUB AND CARDS
      ========================================================================= */}
      <section className="py-24 bg-cream relative border-b border-gold/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-xs font-mono uppercase tracking-wider font-bold mb-2 inline-block">
              Figure 2 From The Book
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-950">
              The Four Foundations of the <br />
              <span className="text-amber-800 italic">Life Operating System™</span>
            </h2>
            <p className="mt-4 text-navy-950/75 text-sm sm:text-base font-light">
              When all four foundations work in harmony, life moves from reactive chaos to conscious fulfilment.
            </p>
          </div>

          {/* 3-Column Executive Architecture: Zero Overlapping, 100% Visible Content */}
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* LEFT COLUMN: 2 FOUNDATIONS (Intent & Energy) */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* 1. Life Intent */}
                <div className="bg-white p-7 rounded-2xl border border-amber-500/30 shadow-sm relative overflow-hidden hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-navy-950 text-gold flex items-center justify-center shrink-0 shadow-sm">
                      <Compass size={22} />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-lg text-navy-950 leading-tight">
                        Life Intent
                      </h3>
                      <span className="font-mono text-xs text-amber-800 font-semibold">
                        What Truly Matters
                      </span>
                    </div>
                  </div>
                  <blockquote className="font-serif italic text-base text-navy-950 mb-4 font-medium leading-relaxed">
                    “Purpose creates direction.”
                  </blockquote>
                  <div className="p-3.5 rounded-xl bg-rose-50/80 border border-rose-200/60 text-xs text-navy-950/80 leading-relaxed">
                    <strong className="text-rose-900 font-bold uppercase tracking-wider block text-[10px] mb-1">
                      When Weakened:
                    </strong>
                    Without intent, living becomes reactive drift and disconnection.
                  </div>
                </div>

                {/* 3. Energy & Resources */}
                <div className="bg-white p-7 rounded-2xl border border-emerald-500/30 shadow-sm relative overflow-hidden hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-navy-950 text-gold flex items-center justify-center shrink-0 shadow-sm">
                      <BatteryCharging size={22} />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-lg text-navy-950 leading-tight">
                        Energy & Resources
                      </h3>
                      <span className="font-mono text-xs text-emerald-800 font-semibold">
                        What It Takes
                      </span>
                    </div>
                  </div>
                  <blockquote className="font-serif italic text-base text-navy-950 mb-4 font-medium leading-relaxed">
                    “Time alone is never enough.”
                  </blockquote>
                  <div className="p-3.5 rounded-xl bg-rose-50/80 border border-rose-200/60 text-xs text-navy-950/80 leading-relaxed">
                    <strong className="text-rose-900 font-bold uppercase tracking-wider block text-[10px] mb-1">
                      When Weakened:
                    </strong>
                    Constant output without physical and emotional recovery causes burnout.
                  </div>
                </div>
              </div>

              {/* CENTER COLUMN: DEDICATED FULFILMENT HUB (NO OVERLAP) */}
              <div className="lg:col-span-2 flex flex-col items-center justify-center py-2 lg:py-0">
                <div className="w-40 h-40 rounded-full bg-navy-950 border-4 border-gold shadow-2xl flex flex-col items-center justify-center text-center p-4 relative group">
                  {/* Subtle pulsing halo */}
                  <div className="absolute inset-0 rounded-full bg-gold/15 blur-md -z-10 animate-pulse" />
                  <Heart size={24} className="text-gold mx-auto mb-1.5" />
                  <div className="font-serif text-white text-base font-bold tracking-wider leading-tight">
                    FULFILMENT
                  </div>
                  <div className="text-[10px] text-amber-200 font-mono mt-1.5 leading-snug px-2">
                    Living with Balance, Purpose & Meaning
                  </div>
                </div>
                <div className="text-[11px] font-mono text-navy-950/60 uppercase tracking-widest mt-3 text-center hidden lg:block font-bold">
                  ✦ Core Integration ✦
                </div>
              </div>

              {/* RIGHT COLUMN: 2 FOUNDATIONS (Attention & Uncertainty) */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* 2. Time & Attention */}
                <div className="bg-white p-7 rounded-2xl border border-blue-500/30 shadow-sm relative overflow-hidden hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-navy-950 text-gold flex items-center justify-center shrink-0 shadow-sm">
                      <Clock size={22} />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-lg text-navy-950 leading-tight">
                        Time & Attention
                      </h3>
                      <span className="font-mono text-xs text-blue-800 font-semibold">
                        How You Live
                      </span>
                    </div>
                  </div>
                  <blockquote className="font-serif italic text-base text-navy-950 mb-4 font-medium leading-relaxed">
                    “Time is fixed. Attention is limited.”
                  </blockquote>
                  <div className="p-3.5 rounded-xl bg-rose-50/80 border border-rose-200/60 text-xs text-navy-950/80 leading-relaxed">
                    <strong className="text-rose-900 font-bold uppercase tracking-wider block text-[10px] mb-1">
                      When Weakened:
                    </strong>
                    Scattered attention and competing demands create chronic overwhelm.
                  </div>
                </div>

                {/* 4. Change & Uncertainty */}
                <div className="bg-white p-7 rounded-2xl border border-purple-500/30 shadow-sm relative overflow-hidden hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-navy-950 text-gold flex items-center justify-center shrink-0 shadow-sm">
                      <Shuffle size={22} />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-lg text-navy-950 leading-tight">
                        Change & Uncertainty
                      </h3>
                      <span className="font-mono text-xs text-purple-800 font-semibold">
                        How You Adapt
                      </span>
                    </div>
                  </div>
                  <blockquote className="font-serif italic text-base text-navy-950 mb-4 font-medium leading-relaxed">
                    “No meaningful life unfolds as planned.”
                  </blockquote>
                  <div className="p-3.5 rounded-xl bg-rose-50/80 border border-rose-200/60 text-xs text-navy-950/80 leading-relaxed">
                    <strong className="text-rose-900 font-bold uppercase tracking-wider block text-[10px] mb-1">
                      When Weakened:
                    </strong>
                    Rigid plans break under pressure. Awareness turns uncertainty into growth.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Strategic Axiom from Figure 2 */}
          <div className="mt-12 max-w-4xl mx-auto p-5 rounded-2xl bg-navy-950 text-center text-white border border-gold/40 shadow-lg">
            <span className="font-mono text-xs uppercase tracking-widest text-gold font-bold">
              ADAPT WITH AWARENESS. LEAD WITH INTENT.
            </span>
            <p className="text-sm text-gray-200 font-light mt-1">
              “Resilience is not bearing unneeded burdens in silence; it is turning uncertainty into conscious renewal.”
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          THE THREE COMPANIONS: HUMAN ARCHETYPES OF MODERN WORKING LIFE
      ========================================================================= */}
      <section className="py-20 bg-ivory border-b border-gold/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-xs font-mono uppercase tracking-wider font-bold mb-3 inline-block">
              Real-World Human Journeys
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-950 leading-tight">
              Which Professional Story Reflects Where You Stand?
            </h2>
            <p className="mt-4 text-navy-950/75 text-base sm:text-lg leading-relaxed font-light">
              Throughout the book, Dr. Srinivas weaves the journeys of three companions. 
              Their struggles with overwhelm, career drift, and family balance will feel intimately familiar.
            </p>
          </div>

          {/* Three Companions Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Vishu */}
            <div className="bg-white p-7 rounded-2xl border border-gold/25 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-2xl font-bold text-navy-950">Vishu</span>
                  <span className="font-mono text-xs text-amber-900 font-semibold px-2.5 py-1 rounded-full bg-amber-100">
                    The Early-Career Builder
                  </span>
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-navy-950/40 mb-1">
                  Everyday Tension
                </div>
                <p className="text-sm text-navy-950/80 mb-5 leading-relaxed font-light">
                  Overloaded with endless options, courses, and opinions. Mistaking relentless activity and busyness for true directional progress.
                </p>
              </div>
              <div className="pt-4 border-t border-navy-950/10">
                <div className="text-xs font-mono uppercase tracking-wider text-emerald-800 font-semibold mb-1">
                  The LOS™ Breakthrough
                </div>
                <p className="text-xs text-navy-950/75 leading-relaxed font-normal">
                  Learned that abundance requires conscious authorising: filtering prospective commitments before surrendering life energy.
                </p>
              </div>
            </div>

            {/* Abhi */}
            <div className="bg-white p-7 rounded-2xl border border-gold/25 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-2xl font-bold text-navy-950">Abhi</span>
                  <span className="font-mono text-xs text-blue-900 font-semibold px-2.5 py-1 rounded-full bg-blue-100">
                    The Mid-Career Leader
                  </span>
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-navy-950/40 mb-1">
                  Everyday Tension
                </div>
                <p className="text-sm text-navy-950/80 mb-5 leading-relaxed font-light">
                  Delivering complex corporate programs with high praise, while experiencing quiet emotional fatigue and feeling trapped in an unchosen lane.
                </p>
              </div>
              <div className="pt-4 border-t border-navy-950/10">
                <div className="text-xs font-mono uppercase tracking-wider text-emerald-800 font-semibold mb-1">
                  The LOS™ Breakthrough
                </div>
                <p className="text-xs text-navy-950/75 leading-relaxed font-normal">
                  Realised career is an evolving portfolio of life projects, not a static destination. Discovered how to redesign his trajectory without reckless risks.
                </p>
              </div>
            </div>

            {/* Vani */}
            <div className="bg-white p-7 rounded-2xl border border-gold/25 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-2xl font-bold text-navy-950">Vani</span>
                  <span className="font-mono text-xs text-purple-900 font-semibold px-2.5 py-1 rounded-full bg-purple-100">
                    The Working Parent
                  </span>
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-navy-950/40 mb-1">
                  Everyday Tension
                </div>
                <p className="text-sm text-navy-950/80 mb-5 leading-relaxed font-light">
                  Leading demanding teams by day and reacting from exhaustion at home. Burning the candle at both ends while carrying chronic personal guilt.
                </p>
              </div>
              <div className="pt-4 border-t border-navy-950/10">
                <div className="text-xs font-mono uppercase tracking-wider text-emerald-800 font-semibold mb-1">
                  The LOS™ Breakthrough
                </div>
                <p className="text-xs text-navy-950/75 leading-relaxed font-normal">
                  Adopted the principle of leading in seasons: awareness before access, presence over perfection, and setting non-negotiable energy boundaries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          THE LIFE PROJECT CYCLE™ (FIGURE 3 INTERACTIVE ENGINE)
      ========================================================================= */}
      <section className="py-24 bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-gold/10 via-transparent to-transparent opacity-50 pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-mono text-xs text-gold uppercase tracking-widest font-semibold mb-2 block">
              Figure 3 · The Engine of Movement
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white">
              The Life Project Cycle™
            </h2>
            <p className="mt-3 text-gold-light font-serif italic text-base sm:text-lg">
              “Life moves in cycles — not straight lines.”
            </p>
            <p className="mt-2 text-sm text-gray-300 font-light">
              Click any phase below to examine its practical mindset, questions, and execution.
            </p>
          </div>

          {/* Phase Selector Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {cyclePhases.map((phase) => (
              <button
                key={phase.id}
                onClick={() => setActiveCyclePhase(phase.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeCyclePhase === phase.id
                    ? 'bg-gold text-navy-950 shadow-lg shadow-gold/20 scale-105'
                    : 'bg-white/10 text-gray-300 hover:bg-white/15'
                }`}
              >
                {phase.id}
              </button>
            ))}
          </div>

          {/* Interactive Phase Feature Card */}
          {currentPhase && (
            <motion.div
              key={currentPhase.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="max-w-4xl mx-auto rounded-3xl bg-navy-900 border border-gold/30 p-8 sm:p-10 shadow-2xl relative"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-gold font-bold">
                    Phase {currentPhase.id}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white mt-1">
                    {currentPhase.subtitle}
                  </h3>
                </div>
                <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-gold/15 text-gold-light border border-gold/30">
                  {currentPhase.tag}
                </span>
              </div>

              <blockquote className="font-serif italic text-lg sm:text-xl text-gold-light mb-6 leading-relaxed">
                {currentPhase.quote}
              </blockquote>

              <p className="text-gray-200 text-sm sm:text-base leading-relaxed font-light mb-8">
                {currentPhase.desc}
              </p>

              <div className="p-4 sm:p-5 rounded-2xl bg-navy-950 border border-gold/20 flex items-start gap-4">
                <Compass size={22} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-gold font-semibold mb-1">
                    Core Reflective Question
                  </div>
                  <div className="font-serif text-base text-white">
                    {currentPhase.question}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Direct link to Toolkit */}
          <div className="text-center mt-12">
            <Link
              to="/toolkit"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-white transition-colors"
            >
              <span>Apply the 6 Phases to Your 30-Day Project</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          EXECUTIVE ENDORSEMENTS & PROFESSIONAL PRAISE
      ========================================================================= */}
      <section className="py-24 bg-cream border-b border-gold/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-xs font-mono uppercase tracking-wider font-bold mb-2 inline-block">
              Executive Praise
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-950">
              What Senior Leaders Are Saying
            </h2>
            <p className="mt-4 text-navy-950/70 text-sm sm:text-base font-light">
              Trusted by corporate executives, engineering directors, and mission-driven leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {executiveTestimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-3xl border border-gold/25 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={15} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <blockquote className="font-serif italic text-navy-950/85 text-sm sm:text-base leading-relaxed mb-6">
                    {t.quote}
                  </blockquote>
                </div>
                <div className="pt-4 border-t border-navy-950/10">
                  <div className="font-sans font-bold text-navy-950 text-sm">
                    {t.author}
                  </div>
                  <div className="text-xs text-amber-900 font-medium">
                    {t.title}
                  </div>
                  <div className="text-[11px] font-mono text-navy-950/50">
                    {t.org}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          MEET THE AUTHOR: DR. SRINIVAS REDDY EDULAKANTI (OFFICIAL PHOTO)
      ========================================================================= */}
      <section className="py-24 bg-ivory relative overflow-hidden border-b border-gold/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Author Photo Column */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group max-w-sm w-full">
                {/* Gold frame backdrop */}
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-600 to-gold rounded-3xl transform rotate-2 group-hover:rotate-0 transition-transform duration-300"></div>
                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-2 border-white bg-navy-950">
                  <img
                    src="/author.jpg"
                    alt="Dr. Srinivas Reddy Edulakanti - Author of The Life Operating System"
                    className="w-full h-auto object-cover object-top aspect-[4/5] hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute -bottom-4 left-6 z-20 bg-navy-950 text-white px-4 py-2 rounded-xl border border-gold/40 shadow-lg text-xs font-mono">
                  <span className="text-gold font-bold">Indian Air Force Veteran</span>
                </div>
              </div>
            </div>

            {/* Author Bio Column */}
            <div className="lg:col-span-7">
              <span className="px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-xs font-mono uppercase tracking-wider font-bold mb-3 inline-block">
                The Author & Transformation Strategist
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-navy-950 mb-2">
                Dr. Srinivas Reddy Edulakanti
              </h2>
              <p className="font-mono text-xs text-amber-900 uppercase tracking-wider mb-6 font-bold">
                Creator of The Life Operating System™ & Life Is a Project™
              </p>

              <div className="space-y-4 text-navy-950/80 text-sm sm:text-base leading-relaxed font-light mb-8">
                <p>
                  Dr. Srinivas Reddy Edulakanti is an Indian Air Force veteran, global enterprise technology leader, and transformation strategist 
                  with nearly three decades of experience leading complex enterprise initiatives across defense avionics, manufacturing, BFSI, 
                  and global consulting.
                </p>
                <p>
                  A PMI-certified program management practitioner, he observed a poignant truth across corporate boardrooms: while organisations 
                  invest millions in systems to ensure predictable delivery, the leaders driving those programs often navigate their personal lives 
                  on adrenaline and quiet exhaustion.
                </p>
                <p>
                  Drawing from his roots in agrarian village life, his discipline in military operations, and decades in enterprise leadership, 
                  he formulated <strong className="text-navy-950 font-semibold">The Life Operating System™</strong>—a practical philosophy 
                  to help human beings reclaim clarity, structure, and intent.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/author"
                  className="px-6 py-3.5 rounded-full font-semibold text-sm bg-navy-950 text-white hover:bg-navy-900 transition-all flex items-center gap-2 shadow-sm"
                >
                  <UserCheck size={16} className="text-gold" />
                  <span>Read Dr. Srinivas' Full Journey</span>
                </Link>

                <a
                  href="mailto:srinivasreddy.edulakanti@gmail.com"
                  className="px-5 py-3.5 rounded-full text-xs font-mono text-navy-950/80 hover:text-amber-800 transition-colors border border-navy-950/15"
                >
                  srinivasreddy.edulakanti@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3D BOOK SPECIFICATIONS & AMAZON PURCHASE SHOWCASE
      ========================================================================= */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookShowcase />
        </div>
      </section>

      {/* =========================================================================
          FINAL PURCHASE CTA BANNER
      ========================================================================= */}
      <section className="py-20 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <p className="font-mono text-xs uppercase tracking-widest text-gold mb-3 font-semibold">
            Begin Living By Design
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight mb-6">
            “The greatest system you will ever manage is your own life.”
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto text-sm sm:text-base font-light mb-8">
            Available on Amazon India in Paperback (₹299) and Hardcase (₹499) editions with Prime Delivery.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.amazon.in/dp/B0HRKKLXN2"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 rounded-full font-bold text-sm bg-gradient-to-r from-amber-500 via-gold to-yellow-400 text-navy-950 shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <ShoppingBag size={18} />
              <span>Buy on Amazon (₹299)</span>
              <ArrowUpRight size={16} />
            </a>
            <Link
              to="/toolkit"
              className="px-7 py-4 rounded-full font-semibold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
            >
              Explore 30-Day Project Charter
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
