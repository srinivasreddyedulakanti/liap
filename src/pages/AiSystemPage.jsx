import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Sparkles,
  Shield,
  Layers,
  Copy,
  Check,
  Cpu,
  Brain,
  Compass,
  ArrowRight,
  UserCheck
} from 'lucide-react'

export default function AiSystemPage() {
  const [copiedId, setCopiedId] = useState(null)

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const aiVsHuman = [
    { ai: 'Information', human: 'Meaning' },
    { ai: 'Speed', human: 'Judgement' },
    { ai: 'Analysis', human: 'Wisdom' },
    { ai: 'Prediction', human: 'Responsibility' },
    { ai: 'Optimisation', human: 'Values' },
    { ai: 'Automation', human: 'Accountability' },
  ]

  const threeRoles = [
    {
      role: 'Amplifier',
      subtitle: 'Strengthens Capability',
      desc: 'Helps you become better at what you already know. Deepens research, expands creative exploration, and articulates complex thinking.',
      color: 'from-amber-500/20 to-amber-500/5'
    },
    {
      role: 'Accelerator',
      subtitle: 'Saves Time & Effort',
      desc: 'Removes routine administrative friction so you can focus on higher-value reflective work and strategic human decisions.',
      color: 'from-blue-500/20 to-blue-500/5'
    },
    {
      role: 'Adviser',
      subtitle: 'Suggests Possibilities',
      desc: 'Surfaces alternative angles, explores blind spots, and drafts scenarios—without ever becoming the decision-maker.',
      color: 'from-purple-500/20 to-purple-500/5'
    }
  ]

  const guardrails = [
    { name: 'Values', why: 'They guide what truly matters to you.' },
    { name: 'Ethics', why: 'They define what is right and wrong.' },
    { name: 'Purpose', why: 'It gives life conscious direction.' },
    { name: 'Identity', why: 'It shapes who you are becoming.' },
    { name: 'Relationships', why: 'They require genuine human presence.' },
    { name: 'Judgement', why: 'It demands wisdom, not only intelligence.' },
    { name: 'Responsibility', why: 'The consequences of every important decision remain yours.' },
  ]

  const systemLayers = [
    { layer: 'Think and Reflect', help: 'Clarify ideas, organise thoughts, reflect, and explore possibilities.' },
    { layer: 'Learn', help: 'Understand new concepts, connect ideas, and accelerate deep learning.' },
    { layer: 'Work', help: 'Draft, analyse, automate routine tasks, and improve intentional productivity.' },
    { layer: 'Life', help: 'Plan life projects, organise information, and simplify everyday decisions.' },
    { layer: 'Growth', help: 'Support reflection, habit building, journaling, and continuous self-development.' },
  ]

  const prompts = [
    {
      id: 'start-prompt',
      phase: 'START Phase',
      title: 'Clarifying What Truly Matters',
      prompt: `“I am considering a life project related to [project or situation]. My current situation is [brief context]. What matters most to me right now is [value or priority]. Ask me reflective questions that help me understand whether this goal genuinely aligns with my values, priorities, and current phase of life. Do not give advice immediately. Help me think clearly before suggesting next steps.”`
    },
    {
      id: 'plan-prompt',
      phase: 'PLAN Phase',
      title: 'Designing a Realistic Roadmap',
      prompt: `“My current life project is [goal or project]. I realistically have [time/energy/resources] available each week. My major responsibilities or constraints are [constraints]. Help me create a practical short-term roadmap with manageable milestones, realistic pacing, and flexibility for difficult periods. Also help me identify assumptions or risks I may not be seeing clearly.”`
    },
    {
      id: 'act-prompt',
      phase: 'ACT Phase',
      title: 'Moving Forward Without Burnout',
      prompt: `“I am currently working on [project or goal]. I intended to do [planned actions], but I am struggling because [challenge or obstacle]. Help me simplify the next steps without abandoning the goal entirely. Suggest ways to reduce unnecessary complexity, pressure, or friction while still maintaining meaningful progress through a Minimum Viable Action™.”`
    },
    {
      id: 'review-prompt',
      phase: 'REVIEW Phase',
      title: 'Building Awareness Through Reflection',
      prompt: `“This week I made progress in [areas of progress] and struggled with [challenges]. Ask me reflective questions that help me understand: what moved forward, what created resistance, what affected my energy, what helped me stay engaged, and what small adjustment would improve the next phase. Wait for my responses before offering observations.”`
    },
    {
      id: 'close-prompt',
      phase: 'CLOSE Phase',
      title: 'Completing with Intention',
      prompt: `“A life project or important phase has reached completion: [project or phase]. Help me reflect on: what was genuinely completed, what I intentionally chose to stop, what worked better than expected, what I would approach differently, what I learned about myself, and what deserves to be carried into the next phase. Help me reflect on the experience fully before summarising it.”`
    },
    {
      id: 'reset-prompt',
      phase: 'RESET Phase',
      title: 'Reorienting When Projects Stall',
      prompt: `“I have a life project that has stalled: [project]. It lost momentum because [situation or reason]. Help me reflect on whether this project still genuinely matters, whether it needs redesign at a smaller scale, or whether it should be intentionally released. Ask questions that help me distinguish between meaningful commitment and emotional attachment driven by guilt, fear, or pride. Do not decide for me. Help me think clearly enough to decide consciously.”`
    }
  ]

  return (
    <div className="min-h-screen bg-cream text-navy-950 pt-28 pb-24">
      {/* HEADER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-3xl">
          <p className="section-label mb-2">Part Four of the Book (Chapters 15–17)</p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-navy-950 mb-4 leading-tight">
            AI and Your <br />
            <em className="text-gold-dark font-normal">Life Operating System™</em>
          </h1>
          <p className="text-navy-950/70 text-base sm:text-lg font-light leading-relaxed">
            “AI may help you think faster. But only you can decide what is worth thinking, living, and becoming.” 
            Explore how Dr. Srinivas Reddy Edulakanti structures human-in-the-loop wisdom in the age of artificial intelligence.
          </p>
        </div>
      </section>

      {/* WHITEBOARD REALISATION: AI CIRCLE INSIDE HUMAN LIFE CIRCLE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="p-8 sm:p-12 rounded-3xl bg-navy-950 text-white border border-gold/30 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs text-gold uppercase tracking-widest font-semibold block mb-2">
                Chapter 15 Scene · The Whiteboard
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium mb-4">
                AI is Not the Operating System. <br />
                <span className="text-gold-light italic">The operating system has always been you.</span>
              </h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light mb-6">
                Srini drew a small circle labelled <strong className="text-white">AI</strong> (speed, prediction, calculation, patterns). 
                Then he drew a much larger circle around it labelled <strong className="text-white">Human Life</strong>. 
                AI can support your system, but it must never become the authority that decides your values, meaning, or what you are willing to accept.
              </p>
              <div className="font-mono text-xs text-gold font-bold">
                “There is a difference between support and surrender.”
              </div>
            </div>

            {/* AI SUPPORT VS HUMAN RESPONSIBILITY TABLE */}
            <div className="lg:col-span-5 bg-navy-900/90 rounded-2xl p-6 border border-gold/20">
              <h3 className="font-mono text-xs uppercase tracking-widest text-gold mb-4 text-center">
                Book Table (Page 114)
              </h3>
              <div className="space-y-2 text-xs">
                <div className="grid grid-cols-2 pb-2 border-b border-white/10 font-mono text-gold-light font-bold">
                  <span>AI Can Support</span>
                  <span>Humans Must Retain</span>
                </div>
                {aiVsHuman.map((row) => (
                  <div key={row.ai} className="grid grid-cols-2 py-1.5 border-b border-white/5 text-gray-200">
                    <span className="text-gray-300">{row.ai}</span>
                    <span className="font-semibold text-white">{row.human}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE 3 ROLES OF AI */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-2xl mb-10">
          <p className="section-label mb-2">Chapter 15 Framework</p>
          <h2 className="font-serif text-3xl font-medium text-navy-950">
            The Three Roles of AI
          </h2>
          <p className="text-sm text-navy-950/70 mt-2 font-light">
            “Most people collect AI tools. They rarely design how those tools fit into their lives.”
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {threeRoles.map((r) => (
            <div
              key={r.role}
              className={`p-7 rounded-3xl bg-gradient-to-br ${r.color} bg-white border border-gold/25 shadow-sm`}
            >
              <span className="font-mono text-xs text-gold-dark font-bold uppercase tracking-wider block mb-1">
                {r.subtitle}
              </span>
              <h3 className="font-serif text-2xl font-medium text-navy-950 mb-3">{r.role}</h3>
              <p className="text-sm text-navy-950/75 leading-relaxed font-light">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* THE 7 HUMAN GUARDRAILS */}
      <section className="py-16 bg-ivory border-y border-gold/20 mb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="section-label mb-2">Human Guardrails (Page 117)</p>
            <h2 className="font-serif text-3xl font-medium text-navy-950">
              What AI Must Not Decide
            </h2>
            <p className="text-sm text-navy-950/70 mt-2 font-light">
              “If you hand these decisions over, you are no longer using a tool. You are allowing an output to lead your life.”
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {guardrails.map((g) => (
              <div
                key={g.name}
                className="p-5 rounded-2xl bg-white border border-gold/25 shadow-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-navy-950 text-gold flex items-center justify-center mb-3 text-xs font-mono font-bold">
                  ✓
                </div>
                <h4 className="font-sans font-bold text-base text-navy-950 mb-1">{g.name}</h4>
                <p className="text-xs text-navy-950/70 font-light leading-relaxed">{g.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 SYSTEM LAYERS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-2xl mb-10">
          <p className="section-label mb-2">Personal AI Architecture (Page 121)</p>
          <h2 className="font-serif text-3xl font-medium text-navy-950">
            The Five Layers of Your Personal AI System
          </h2>
          <p className="text-sm text-navy-950/70 mt-2 font-light">
            “Your life needs a system. So does the way you use AI.”
          </p>
        </div>

        <div className="space-y-3 max-w-4xl">
          {systemLayers.map((sl, i) => (
            <div
              key={sl.layer}
              className="p-5 rounded-2xl bg-white border border-gold/20 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <span className="w-9 h-9 rounded-xl bg-navy-950 text-gold flex items-center justify-center font-mono font-bold text-xs shrink-0">
                  0{i + 1}
                </span>
                <span className="font-sans font-bold text-base text-navy-950">{sl.layer}</span>
              </div>
              <p className="text-xs sm:text-sm text-navy-950/70 font-light max-w-lg">{sl.help}</p>
            </div>
          ))}
        </div>
      </section>

      {/* APPENDIX A: REFLECTIVE AI PROMPT BANK */}
      <section className="py-20 bg-navy-950 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="font-mono text-xs text-gold uppercase tracking-widest font-semibold block mb-2">
              Appendix A · Direct from the Book
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              Reflective AI Prompt Bank
            </h2>
            <p className="text-sm text-gray-300 font-light mt-3 leading-relaxed">
              Use these prompts with ChatGPT, Claude, or any AI assistant. They are specifically engineered 
              so the AI asks reflective coaching questions rather than rushing to give advice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {prompts.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-3xl bg-navy-900 border border-gold/25 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-gold uppercase tracking-wider">
                      {item.phase}
                    </span>
                    <button
                      onClick={() => handleCopy(item.id, item.prompt)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-white/10 hover:bg-gold hover:text-navy-950 transition-all text-gray-200"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check size={13} className="text-emerald-400" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>Copy Prompt</span>
                        </>
                      )}
                    </button>
                  </div>
                  <h4 className="font-serif text-lg font-medium text-white mb-3">{item.title}</h4>
                  <p className="font-mono text-xs text-gray-300 bg-navy-950/80 p-4 rounded-xl border border-white/10 leading-relaxed font-light">
                    {item.prompt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
