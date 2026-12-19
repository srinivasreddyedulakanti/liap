import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Layers,
  Compass,
  Repeat,
  Heart,
  TrendingUp,
  Target,
  CheckCircle,
  Clock,
  BatteryCharging,
  Shuffle,
  AlertCircle,
  HelpCircle,
  ArrowRight
} from 'lucide-react'
import { Link } from 'react-router-dom'

export default function FrameworkPage() {
  const [activeTab, setActiveTab] = useState('portfolio')

  const fourTypes = [
    {
      num: '1',
      title: 'CORE LIFE PROJECTS',
      subtitle: 'You Sustain Them',
      items: ['Health & Vitality', 'Key Relationships', 'Inner Well-being'],
      nature: 'Ongoing. Never complete. Require consistency.',
      desc: 'The foundations on which everything else depends. When neglected, they do not remain neutral—they weaken. They deserve consistent care, not crisis management.',
      color: 'border-amber-500 bg-amber-50/50'
    },
    {
      num: '2',
      title: 'GROWTH LIFE PROJECTS',
      subtitle: 'You Build Them',
      items: ['Career Progression', 'Education & Craft', 'Parenting & Nurturing'],
      nature: 'Evolving. Long-term. Require direction.',
      desc: 'Move forward through intentional progress over time. Effort without direction eventually becomes exhaustion. The key question is: "Am I moving in the right direction?"',
      color: 'border-blue-500 bg-blue-50/50'
    },
    {
      num: '3',
      title: 'DIRECTION LIFE PROJECTS',
      subtitle: 'You Define Them',
      items: ['Purpose & Values', 'Identity', 'Personal Reinvention'],
      nature: 'Not urgent. Deeply important. Require reflection.',
      desc: 'The projects people postpone most. They rarely feel urgent, but they influence everything: career choices, standards, and the sense of meaning in daily life.',
      color: 'border-purple-500 bg-purple-50/50'
    },
    {
      num: '4',
      title: 'EXECUTION LIFE PROJECTS',
      subtitle: 'You Complete Them',
      items: ['Events & Launches', 'Major Decisions', 'Life Transitions'],
      nature: 'Time-bound. Outcome-driven. Require focus.',
      desc: 'Visible, bounded projects with a clear beginning, defined purpose, and an endpoint (e.g. house move, career change, rebuilding after loss).',
      color: 'border-emerald-500 bg-emerald-50/50'
    }
  ]

  const portfolioDomains = [
    {
      title: 'Health & Well-being',
      bullets: ['Physical energy', 'Sleep and rest', 'Mental resilience'],
      type: 'Core'
    },
    {
      title: 'Relationships & Family',
      bullets: ['People who matter most', 'Time and presence', 'Parenting and care'],
      type: 'Core / Growth'
    },
    {
      title: 'Career & Professional Growth',
      bullets: ['Current role mastery', 'Direction and meaning', 'New evolving paths'],
      type: 'Growth'
    },
    {
      title: 'Financial Stability',
      bullets: ['Ongoing security', 'Deliberate planning', 'Avoiding future crises'],
      type: 'Execution / Core'
    },
    {
      title: 'Learning & Personal Development',
      bullets: ['Staying curious', 'Building capability', 'Continuous education'],
      type: 'Growth'
    },
    {
      title: 'Identity & Inner Well-being',
      bullets: ['Who you are becoming', 'What you believe', 'Connection to self'],
      type: 'Direction'
    },
    {
      title: 'Major Transitions & Decisions',
      bullets: ['A career pivot', 'A move or relocation', 'Rebuilding after loss'],
      type: 'Execution'
    }
  ]

  const sixPhases = [
    {
      phase: 'START',
      theme: 'The Power of Authorisation',
      summary: 'Before effort, before planning, before discipline: pause long enough to formally authorise the project yourself. Pass it through the 3 filters: Meaning, Reality, and Ownership.',
      action: 'Write your Life Project Charter. Declare: "I choose to lead this. Now."'
    },
    {
      phase: 'PLAN',
      theme: 'Design Your Life Roadmap',
      summary: 'Do not design for your best week. Design for your hardest realistic week. Sequence instead of stacking. Create 3 milestones (Early Marker, Midpoint Shift, Visible Completion) rather than endless tasks.',
      action: 'Identify 1 weekly focus block + 2 non-negotiable minimum actions.'
    },
    {
      phase: 'ACT',
      theme: 'Execute Without Burnout',
      summary: 'Action is not intensity; it is continuity. Avoid the "Hero Mode" trap (starting with extreme pressure and abandoning by Sunday). Establish your Minimum Viable Action™ (MVA™).',
      action: 'Ask daily: "Can I re-enter today?" Mature action pauses without guilt and resumes without drama.'
    },
    {
      phase: 'REVIEW',
      theme: 'Adjust Without Self-Judgement',
      summary: 'A 10-minute weekly pause to listen to three signals: Energy (draining or growing?), Emotion (tension or calm?), and Progress (purposeful movement or drift?).',
      action: 'Ask: "What is happening—and what does it need?" Course correction without shame.'
    },
    {
      phase: 'CLOSE',
      theme: 'Complete, Learn, and Release',
      summary: 'Unclosed projects leak energy. Close across three dimensions: Practical Closure (naming what is done), Learning Closure (extracting wisdom), and Emotional Closure (releasing the weight).',
      action: 'Acknowledge: "This chapter mattered. This experience changed me. Now I can let it rest."'
    },
    {
      phase: 'RESET',
      theme: 'When Projects Stall or Fall Apart',
      summary: 'Stalling is not weakness; it is valuable feedback. Separate the project from yourself: "The project stalled. I did not." Re-evaluate filters and restart smaller.',
      action: 'Decide with open eyes: Redesign it at a sustainable scale, or consciously release it.'
    }
  ]

  return (
    <div className="min-h-screen bg-cream text-navy-950 pt-28 pb-24">
      {/* HEADER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center max-w-3xl mx-auto">
          <p className="section-label mb-2">Architectural Blueprint</p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-navy-950 mb-4 leading-tight">
            The Three Systems. <br />
            <em className="text-gold-dark font-normal">One Integrated Life.</em>
          </h1>
          <p className="text-navy-950/70 text-base sm:text-lg font-light leading-relaxed">
            The complete methodology introduced by Dr. Srinivas Reddy Edulakanti: 
            The Life Operating System™ (Structure), The Life Project Cycle™ (Movement), and Life’s Way of Working™ (Execution).
          </p>
        </div>
      </section>

      {/* 3 CORE PILLARS OVERVIEW */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div id="los" className="scroll-mt-24 p-8 rounded-3xl bg-white border border-gold/25 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-navy-950 text-gold flex items-center justify-center mb-6">
              <Layers size={24} />
            </div>
            <span className="font-mono text-xs text-gold-dark font-bold uppercase tracking-wider">
              System 1 · Structure
            </span>
            <h3 className="font-serif text-2xl font-medium text-navy-950 mt-1 mb-3">
              The Life Operating System™
            </h3>
            <p className="text-sm text-navy-950/70 leading-relaxed font-light">
              Not a planner. Not a productivity app. The conscious, ongoing practice of seeing how you actually live, 
              balancing Life Intent, Time & Attention, Energy & Resources, and Uncertainty toward Fulfilment.
            </p>
          </div>

          <div id="lpc" className="scroll-mt-24 p-8 rounded-3xl bg-white border border-gold/25 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-navy-950 text-gold flex items-center justify-center mb-6">
              <Repeat size={24} />
            </div>
            <span className="font-mono text-xs text-gold-dark font-bold uppercase tracking-wider">
              System 2 · Movement
            </span>
            <h3 className="font-serif text-2xl font-medium text-navy-950 mt-1 mb-3">
              The Life Project Cycle™
            </h3>
            <p className="text-sm text-navy-950/70 leading-relaxed font-light">
              If the system gives life structure, the cycle gives it movement. A six-phase repeatable rhythm: 
              START → PLAN → ACT → REVIEW → CLOSE → RESET to navigate life without drifting.
            </p>
          </div>

          <div id="lwow" className="scroll-mt-24 p-8 rounded-3xl bg-white border border-gold/25 shadow-sm">
            <div id="mva" className="scroll-mt-24 w-12 h-12 rounded-2xl bg-navy-950 text-gold flex items-center justify-center mb-6">
              <Compass size={24} />
            </div>
            <span className="font-mono text-xs text-gold-dark font-bold uppercase tracking-wider">
              System 3 · Execution
            </span>
            <h3 className="font-serif text-2xl font-medium text-navy-950 mt-1 mb-3">
              Life’s Way of Working™
            </h3>
            <p className="text-sm text-navy-950/70 leading-relaxed font-light">
              Your personal pattern of execution. How you act when energy is low, how you return after interruption, 
              and how the Minimum Viable Action™ (MVA™) sustains progress across months.
            </p>
          </div>
        </div>
      </section>

      {/* FIGURE 1: THE FOUR TYPES OF LIFE PROJECTS */}
      <section className="py-16 bg-ivory border-y border-gold/20 mb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="section-label mb-2">Figure 1 · Book Reference (Page 35)</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950">
              The Four Types of Life Projects
            </h2>
            <p className="text-sm text-navy-950/70 mt-2 font-light">
              “Different by nature. Different by approach. All essential. You managing all of them.”
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fourTypes.map((item) => (
              <div
                key={item.num}
                className={`p-7 rounded-3xl bg-white border-2 ${item.color} shadow-sm`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="font-mono text-xs text-navy-950/40 uppercase tracking-widest">
                      Type {item.num}
                    </span>
                    <h3 className="font-sans font-bold text-lg text-navy-950">{item.title}</h3>
                  </div>
                  <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-navy-950 text-gold">
                    {item.subtitle}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {item.items.map((sub) => (
                    <span
                      key={sub}
                      className="px-2.5 py-1 rounded-lg bg-navy-950/5 text-xs text-navy-950 font-medium"
                    >
                      • {sub}
                    </span>
                  ))}
                </div>

                <div className="font-mono text-xs text-gold-dark font-semibold mb-2">
                  {item.nature}
                </div>
                <p className="text-xs text-navy-950/70 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIGURE 4: YOUR LIFE PROJECTS PORTFOLIO™ */}
      <section id="portfolio" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-2xl mb-10">
          <p className="section-label mb-2">Figure 4 · Portfolio Architecture (Page 93)</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950">
            Your Life Projects Portfolio™
          </h2>
          <p className="text-sm text-navy-950/70 mt-2 font-light">
            “Multiple Projects. One Integrated Life. You cannot give everything equal attention at once; 
            success comes from conscious sequencing.”
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {portfolioDomains.map((dom) => (
            <div
              key={dom.title}
              className="p-6 rounded-2xl bg-white border border-gold/20 shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-gold-dark font-bold block mb-2">
                  {dom.type}
                </span>
                <h4 className="font-sans font-bold text-base text-navy-950 mb-3">{dom.title}</h4>
                <ul className="space-y-1.5 text-xs text-navy-950/70 font-light">
                  {dom.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-gold"></span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6-PHASE CYCLE DEEP-DIVE TABLE */}
      <section className="py-20 bg-navy-950 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-mono text-xs text-gold uppercase tracking-widest font-semibold mb-2">
              The Repeatable Rhythm
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              The 6 Phases of the Life Project Cycle™
            </h2>
            <p className="text-sm text-gray-300 font-light mt-3">
              Adapted from world-class project management into a human-scale rhythm.
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {sixPhases.map((p, idx) => (
              <div
                key={p.phase}
                className="p-6 sm:p-8 rounded-3xl bg-navy-900 border border-gold/25 shadow-xl flex flex-col md:flex-row gap-6 items-start"
              >
                <div className="shrink-0 flex items-center gap-3 md:flex-col md:items-start">
                  <span className="w-12 h-12 rounded-2xl bg-gold/15 text-gold border border-gold/30 flex items-center justify-center font-mono font-black text-sm">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-gold-light font-bold">
                    {p.phase}
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-white mb-2">
                    {p.theme}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed font-light mb-4">
                    {p.summary}
                  </p>
                  <div className="p-3.5 rounded-xl bg-navy-950/80 border border-gold/20 text-xs text-gold-light font-medium flex items-center gap-2">
                    <CheckCircle size={16} className="text-gold shrink-0" />
                    <span>{p.action}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Callout to Toolkit */}
          <div className="mt-14 text-center">
            <Link
              to="/toolkit"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm bg-gradient-to-r from-amber-600 via-gold to-amber-500 text-navy-950 shadow-lg hover:scale-105 active:scale-95 transition-all"
            >
              <span>Build Your Life Project Charter in the Toolkit</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* THE REFLECTION LOOP™ */}
      <section id="reflection" className="scroll-mt-24 py-20 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white border-2 border-gold/30 shadow-lg text-center">
            <p className="section-label mb-2">The Reflection Loop™ (Chapter 15)</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950 mb-4">
              Pause → Observe → Discern → Decide
            </h2>
            <p className="text-sm sm:text-base text-navy-950/75 max-w-2xl mx-auto font-light leading-relaxed mb-8">
              “Whenever life feels rushed, uncertain, or overwhelming, return to these four steps. 
              Without reflection, speed becomes distraction. With reflection, even difficult decisions become intentional.”
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <div className="p-4 rounded-xl bg-ivory border border-gold/20">
                <div className="font-mono text-xs text-gold-dark font-bold uppercase mb-1">Step 1</div>
                <div className="font-sans font-bold text-sm text-navy-950">Pause</div>
                <p className="text-[11px] text-navy-950/70 mt-1">Create space. Resist the urge to react immediately.</p>
              </div>
              <div className="p-4 rounded-xl bg-ivory border border-gold/20">
                <div className="font-mono text-xs text-gold-dark font-bold uppercase mb-1">Step 2</div>
                <div className="font-sans font-bold text-sm text-navy-950">Observe</div>
                <p className="text-[11px] text-navy-950/70 mt-1">See reality. Notice facts, emotions, and underlying patterns.</p>
              </div>
              <div className="p-4 rounded-xl bg-ivory border border-gold/20">
                <div className="font-mono text-xs text-gold-dark font-bold uppercase mb-1">Step 3</div>
                <div className="font-sans font-bold text-sm text-navy-950">Discern</div>
                <p className="text-[11px] text-navy-950/70 mt-1">Separate noise from signal. Distinguish what truly matters.</p>
              </div>
              <div className="p-4 rounded-xl bg-ivory border border-gold/20">
                <div className="font-mono text-xs text-gold-dark font-bold uppercase mb-1">Step 4</div>
                <div className="font-sans font-bold text-sm text-navy-950">Decide</div>
                <p className="text-[11px] text-navy-950/70 mt-1">Choose consciously from your own wisdom, not external haste.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
