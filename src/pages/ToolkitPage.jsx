import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Compass,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  Download,
  Copy,
  Check,
  RefreshCw,
  FileText
} from 'lucide-react'

export default function ToolkitPage() {
  const [copied, setCopied] = useState(false)
  const [activeStep, setActiveStep] = useState(1)

  // Step 1: Charter Form State
  const [charter, setCharter] = useState({
    name: 'Rebuild daily physical stamina and sleep quality',
    purpose: 'To feel rested and focused so I can show up for work and family without exhaustion.',
    outcome: 'Waking up refreshed, maintaining energy until evening, walking 20 minutes 3x a week.',
    constraints: 'Work schedule ends late; need to protect 7 hours of rest without screen time.',
    stakeholders: 'My family, my team at work.',
    date: new Date().toISOString().split('T')[0]
  })

  // Step 2: Roadmap State
  const [roadmap, setRoadmap] = useState({
    milestone1: 'Week 1: Consistent bedtime set at 10:30 PM for 5 days.',
    milestone2: 'Week 2: Completed 3 consecutive 20-min morning walks.',
    milestone3: 'Week 4: Noticeable improvement in midday focus and emotional calmness.',
    startingNow: 'Set alarm for sleep prep tonight.',
    startingNext: 'Schedule walking block on calendar.',
    startingLater: 'Enrolling in weekend fitness classes.',
    mva: 'Put on walking shoes and step outside for 5 minutes of fresh air.'
  })

  const driftRisks = [
    {
      risk: 'Low Energy',
      warning: 'Skipping even small scheduled actions',
      recovery: 'Execute Minimum Viable Action™ only. No guilt.'
    },
    {
      risk: 'Overplanning',
      warning: 'Endless thinking and organizing without movement',
      recovery: 'Take one visible physical action within 24 hours.'
    },
    {
      risk: 'Avoidance',
      warning: 'Delaying the weekly 10-minute review',
      recovery: 'Sit for just 3 minutes with the 5 review questions.'
    },
    {
      risk: 'Perfectionism',
      warning: 'Waiting for ideal conditions or a "fresh start" Monday',
      recovery: 'Reduce scope—not commitment. Restart today.'
    },
    {
      risk: 'Overload',
      warning: 'Everything feels equally urgent and demanding',
      recovery: 'Re-identify the single active priority. Sequence the rest.'
    }
  ]

  const weeklyQuestions = [
    'What genuinely moved forward this week?',
    'What stalled—and what was the real underlying reason?',
    'What drained my energy most?',
    'What restored my energy?',
    'What is one small adjustment that would make next week better?'
  ]

  const handleCopyCharter = () => {
    const text = `
=============================================
LIFE PROJECT CHARTER™ (Appendix B)
The Life Operating System™ by Dr. Srinivas Reddy Edulakanti
=============================================
PROJECT NAME: ${charter.name}
PURPOSE: ${charter.purpose}
SUCCESS OUTCOME: ${charter.outcome}
CONSTRAINTS: ${charter.constraints}
STAKEHOLDERS: ${charter.stakeholders}
AUTHORISATION: "I choose to lead this. Now."
DATE: ${charter.date}

ROADMAP & MILESTONES:
- Early Marker (Week 1): ${roadmap.milestone1}
- Midpoint Shift (Week 2): ${roadmap.milestone2}
- Visible Completion (Week 4): ${roadmap.milestone3}
- Minimum Viable Action™: ${roadmap.mva}
=============================================
`
    navigator.clipboard.writeText(text.trim())
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <div className="min-h-screen bg-cream text-navy-950 pt-28 pb-24">
      {/* HEADER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-3xl">
          <p className="section-label mb-2">Appendix B · Interactive 30-Day Workbook</p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-navy-950 mb-4 leading-tight">
            Your First Life Project
          </h1>
          <p className="text-navy-950/70 text-base sm:text-lg font-light leading-relaxed">
            “Not everything at once. Not your entire future. Just one meaningful area that deserves conscious attention—now, 
            in this season of your life. Give this first project 30 days.”
          </p>
        </div>

        {/* Steps Navigation */}
        <div className="flex flex-wrap gap-2 mt-8">
          {[
            { n: 1, label: '1. Authorise Charter' },
            { n: 2, label: '2. Design Roadmap' },
            { n: 3, label: '3. Anticipate Drift' },
            { n: 4, label: '4. Weekly Review' },
            { n: 5, label: '5. Closure Tool' },
          ].map((s) => (
            <button
              key={s.n}
              onClick={() => setActiveStep(s.n)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeStep === s.n
                  ? 'bg-navy-950 text-gold shadow-md'
                  : 'bg-white border border-gold/25 text-navy-950/70 hover:bg-gold/10'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </section>

      {/* WORKBOOK INTERACTIVE CONTAINER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* STEP 1: CHARTER */}
        {activeStep === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 sm:p-10 rounded-3xl bg-white border border-gold/30 shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-gold/20 mb-8">
              <div>
                <span className="font-mono text-xs text-gold-dark font-bold uppercase tracking-wider">
                  Step 1 · The Power of Authorisation
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950 mt-1">
                  Life Project Charter
                </h2>
              </div>
              <button
                onClick={handleCopyCharter}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-navy-950 text-gold hover:bg-navy-900 transition-colors shadow-sm"
              >
                {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Formatted Charter'}</span>
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-navy-950 font-bold mb-1">
                  Project Name <span className="text-navy-950/50 normal-case font-normal">(Clear. Human. Specific. Not a category—a commitment.)</span>
                </label>
                <input
                  type="text"
                  value={charter.name}
                  onChange={(e) => setCharter({ ...charter, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-ivory focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold font-sans text-sm text-navy-950"
                  placeholder="e.g. Rebuild physical health over next 60 days"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-navy-950 font-bold mb-1">
                  Purpose <span className="text-navy-950/50 normal-case font-normal">(Why does this genuinely matter now—in this season of life?)</span>
                </label>
                <textarea
                  rows={3}
                  value={charter.purpose}
                  onChange={(e) => setCharter({ ...charter, purpose: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-ivory focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold font-sans text-sm text-navy-950"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-navy-950 font-bold mb-1">
                  Success / Outcome <span className="text-navy-950/50 normal-case font-normal">(What would meaningful progress honestly look like?)</span>
                </label>
                <textarea
                  rows={2}
                  value={charter.outcome}
                  onChange={(e) => setCharter({ ...charter, outcome: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-ivory focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold font-sans text-sm text-navy-950"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-navy-950 font-bold mb-1">
                    Real Constraints <span className="text-navy-950/50 normal-case font-normal">(Time, energy, budget)</span>
                  </label>
                  <input
                    type="text"
                    value={charter.constraints}
                    onChange={(e) => setCharter({ ...charter, constraints: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-ivory focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold font-sans text-sm text-navy-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-navy-950 font-bold mb-1">
                    Stakeholders <span className="text-navy-950/50 normal-case font-normal">(Who else is affected?)</span>
                  </label>
                  <input
                    type="text"
                    value={charter.stakeholders}
                    onChange={(e) => setCharter({ ...charter, stakeholders: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gold/30 bg-ivory focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold font-sans text-sm text-navy-950"
                  />
                </div>
              </div>

              {/* Authorisation declaration */}
              <div className="p-6 rounded-2xl bg-navy-950 text-white border border-gold/30 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-gold font-bold">
                    Solemn Authorisation
                  </div>
                  <div className="font-serif italic text-xl text-gold-light mt-1">
                    “I choose to lead this. Now.”
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-gray-400 block">Commitment Date</span>
                  <span className="font-mono text-xs text-white font-semibold">{charter.date}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setActiveStep(2)}
                className="px-6 py-3 rounded-xl font-semibold text-sm bg-gold text-navy-950 hover:bg-gold-light transition-colors"
              >
                Next: Design Your Roadmap →
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: ROADMAP */}
        {activeStep === 2 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 sm:p-10 rounded-3xl bg-white border border-gold/30 shadow-xl"
          >
            <div className="pb-6 border-b border-gold/20 mb-8">
              <span className="font-mono text-xs text-gold-dark font-bold uppercase tracking-wider">
                Step 2 · Design Around Reality
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950 mt-1">
                Life Project Roadmap
              </h2>
              <p className="text-xs text-navy-950/60 font-light mt-1">
                “Design for your hardest realistic week—not the best version of your life.”
              </p>
            </div>

            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-amber-50/60 border border-gold/20">
                <span className="font-mono text-xs uppercase tracking-wider text-gold-dark font-bold block mb-2">
                  Three Milestones (Not Task Lists)
                </span>
                <div className="space-y-3">
                  <div>
                    <span className="text-xs font-sans font-semibold text-navy-950">1. Early Marker (First 1–2 weeks):</span>
                    <input
                      type="text"
                      value={roadmap.milestone1}
                      onChange={(e) => setRoadmap({ ...roadmap, milestone1: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-xs rounded-lg border border-gold/30 bg-white"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-sans font-semibold text-navy-950">2. Midpoint Shift (Week 2–3):</span>
                    <input
                      type="text"
                      value={roadmap.milestone2}
                      onChange={(e) => setRoadmap({ ...roadmap, milestone2: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-xs rounded-lg border border-gold/30 bg-white"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-sans font-semibold text-navy-950">3. Visible Completion (Day 30):</span>
                    <input
                      type="text"
                      value={roadmap.milestone3}
                      onChange={(e) => setRoadmap({ ...roadmap, milestone3: e.target.value })}
                      className="w-full mt-1 px-3 py-2 text-xs rounded-lg border border-gold/30 bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* MVA Callout */}
              <div className="p-6 rounded-2xl bg-navy-950 text-white border border-gold/30">
                <div className="flex items-center gap-2 text-gold font-mono text-xs uppercase font-bold mb-2">
                  <Sparkles size={16} />
                  <span>Minimum Viable Action™ (MVA™)</span>
                </div>
                <p className="text-xs text-gray-300 font-light mb-3">
                  What is the smallest action that preserves momentum on difficult days when almost nothing else works?
                </p>
                <input
                  type="text"
                  value={roadmap.mva}
                  onChange={(e) => setRoadmap({ ...roadmap, mva: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-navy-900 border border-gold/40 text-gold-light text-xs font-medium focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-8 flex justify-between">
              <button
                onClick={() => setActiveStep(1)}
                className="text-xs font-semibold text-navy-950/60 hover:text-navy-950"
              >
                ← Back to Charter
              </button>
              <button
                onClick={() => setActiveStep(3)}
                className="px-6 py-3 rounded-xl font-semibold text-sm bg-gold text-navy-950 hover:bg-gold-light transition-colors"
              >
                Next: Prepare for Drift →
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3: DRIFT ANTICIPATOR */}
        {activeStep === 3 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 sm:p-10 rounded-3xl bg-white border border-gold/30 shadow-xl"
          >
            <div className="pb-6 border-b border-gold/20 mb-8">
              <span className="font-mono text-xs text-gold-dark font-bold uppercase tracking-wider">
                Step 3 · Proactive Resilience
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950 mt-1">
                Prepare for Drift Before It Arrives
              </h2>
              <p className="text-xs text-navy-950/60 font-light mt-1">
                “Every life project drifts. Not because you are weak, but because life changes. Do not ask: ‘Will drift happen?’ Ask: ‘What will I do when it does?’”
              </p>
            </div>

            <div className="space-y-3">
              {driftRisks.map((d) => (
                <div
                  key={d.risk}
                  className="p-4 sm:p-5 rounded-2xl bg-ivory border border-gold/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="sm:w-1/3">
                    <span className="font-sans font-bold text-sm text-navy-950 block">{d.risk}</span>
                    <span className="text-[11px] text-navy-950/60 font-light">Warning: {d.warning}</span>
                  </div>
                  <div className="sm:w-2/3 p-3 rounded-xl bg-white border border-gold/25 text-xs text-emerald-900 font-medium">
                    <strong className="text-gold-dark block text-[10px] font-mono uppercase">Recovery Response:</strong>
                    {d.recovery}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-between">
              <button
                onClick={() => setActiveStep(2)}
                className="text-xs font-semibold text-navy-950/60 hover:text-navy-950"
              >
                ← Back to Roadmap
              </button>
              <button
                onClick={() => setActiveStep(4)}
                className="px-6 py-3 rounded-xl font-semibold text-sm bg-gold text-navy-950 hover:bg-gold-light transition-colors"
              >
                Next: Weekly Review Rhythm →
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: 10-MINUTE WEEKLY REVIEW */}
        {activeStep === 4 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 sm:p-10 rounded-3xl bg-white border border-gold/30 shadow-xl"
          >
            <div className="pb-6 border-b border-gold/20 mb-8">
              <span className="font-mono text-xs text-gold-dark font-bold uppercase tracking-wider">
                Step 4 · Sustainable Alignment
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950 mt-1">
                Your 10-Minute Weekly Review
              </h2>
              <p className="text-xs text-navy-950/60 font-light mt-1">
                “10 minutes. No judgement. Just honest awareness.”
              </p>
            </div>

            <div className="space-y-4">
              {weeklyQuestions.map((q, i) => (
                <div key={q} className="p-4 rounded-xl bg-ivory border border-gold/20">
                  <label className="block text-xs font-mono font-bold text-navy-950 mb-2">
                    Question {i + 1}: {q}
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gold/30 bg-white"
                    placeholder="Your honest reflection..."
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-between">
              <button
                onClick={() => setActiveStep(3)}
                className="text-xs font-semibold text-navy-950/60 hover:text-navy-950"
              >
                ← Back to Drift
              </button>
              <button
                onClick={() => setActiveStep(5)}
                className="px-6 py-3 rounded-xl font-semibold text-sm bg-gold text-navy-950 hover:bg-gold-light transition-colors"
              >
                Next: Closure Tool →
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 5: CLOSURE TOOL */}
        {activeStep === 5 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 sm:p-10 rounded-3xl bg-white border border-gold/30 shadow-xl"
          >
            <div className="pb-6 border-b border-gold/20 mb-8">
              <span className="font-mono text-xs text-gold-dark font-bold uppercase tracking-wider">
                Step 5 · Day 30 Maturity
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950 mt-1">
                Complete the Cycle Intentionally
              </h2>
              <p className="text-xs text-navy-950/60 font-light mt-1">
                “At Day 30, pause before immediately starting something new. Do not skip closure.”
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
              <div className="p-5 rounded-2xl bg-amber-50/50 border border-gold/25">
                <h4 className="font-sans font-bold text-sm text-navy-950 mb-2">1. Practical Closure</h4>
                <p className="text-xs text-navy-950/70 font-light mb-3">
                  What was genuinely completed? What did I intentionally stop?
                </p>
                <textarea rows={3} className="w-full p-2 text-xs rounded-lg border border-gold/30 bg-white" />
              </div>

              <div className="p-5 rounded-2xl bg-blue-50/50 border border-gold/25">
                <h4 className="font-sans font-bold text-sm text-navy-950 mb-2">2. Learning Closure</h4>
                <p className="text-xs text-navy-950/70 font-light mb-3">
                  What worked better than expected? What would I approach differently?
                </p>
                <textarea rows={3} className="w-full p-2 text-xs rounded-lg border border-gold/30 bg-white" />
              </div>

              <div className="p-5 rounded-2xl bg-purple-50/50 border border-gold/25">
                <h4 className="font-sans font-bold text-sm text-navy-950 mb-2">3. Emotional Closure</h4>
                <p className="text-xs text-navy-950/70 font-light mb-3">
                  What did this cost me, what did it teach me, and what can I now release?
                </p>
                <textarea rows={3} className="w-full p-2 text-xs rounded-lg border border-gold/30 bg-white" />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-navy-950 text-white text-center border border-gold/30">
              <p className="font-serif italic text-lg text-gold-light mb-2">
                “Acknowledged effort becomes confidence.”
              </p>
              <p className="text-xs text-gray-300 font-light">
                Congratulations on completing your first consciously led life project cycle.
              </p>
            </div>
          </motion.div>
        )}
      </section>
    </div>
  )
}
