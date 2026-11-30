import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, ChevronRight, CheckCircle2, Bookmark, Sparkles, User, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ChaptersPage() {
  const [selectedPart, setSelectedPart] = useState('ALL')
  const [activeChapter, setActiveChapter] = useState('01')

  const parts = [
    { id: 'ALL', label: 'All Chapters (17)' },
    { id: 'PART 1', label: 'Part 1: Mindset (1–4)' },
    { id: 'PART 2', label: 'Part 2: The Cycle (5–10)' },
    { id: 'PART 3', label: 'Part 3: In Action (11–14)' },
    { id: 'PART 4', label: 'Part 4: AI & Life (15–17)' },
  ]

  const chapters = [
    {
      n: '01',
      part: 'PART 1',
      page: '5',
      title: 'Every Life Is Already a Project',
      companion: 'Vishu, Abhi, & Vani',
      quote: '“The difference isn’t that work has projects and life doesn’t. It’s that work gives them names.”',
      synopsis: 'Srini gathers Vishu, Abhi, and Vani to examine what they worked on yesterday. Beneath ordinary routines, they discover that life already consumes time, energy, and choices under uncertainty—demanding management whether named or not.',
      takeaway: 'Life does not wait for formal terminology before demanding management. You are already managing life projects.',
      keyQuestion: 'What invisible projects are already shaping my life right now?'
    },
    {
      n: '02',
      part: 'PART 1',
      page: '13',
      title: 'You Are the Life Project Manager',
      companion: 'All Companions',
      quote: '“In life, that role already exists. It is not vacant. It has always been yours.”',
      synopsis: 'Ownership is not control; it is direction. Moving away from reactive postponement, this chapter reveals the Project Manager role you already hold and the shift from living by default to living by design.',
      takeaway: 'You cannot hold ownership in percentages. You either accept responsibility for your direction, or circumstances decide for you.',
      keyQuestion: 'Who is actually directing my life right now: conscious choice or default momentum?'
    },
    {
      n: '03',
      part: 'PART 1',
      page: '18',
      title: 'Your Life Projects',
      companion: 'Abhi',
      quote: '“You cannot intentionally lead what you have never named.”',
      synopsis: 'Abhi unpacks his invisible mental load. Life is introduced as a portfolio of interconnected projects across Core, Growth, Direction, and Execution domains that draw from finite human capacity.',
      takeaway: 'Categorise your commitments into 4 distinct project types to avoid life fatigue.',
      keyQuestion: 'Which life project is draining energy without producing meaningful movement?'
    },
    {
      n: '04',
      part: 'PART 1',
      page: '25',
      title: 'Your Life Operating System™',
      companion: 'Srini’s Story',
      quote: '“Not a planner. Not a productivity method. The conscious, ongoing practice of seeing how you live.”',
      synopsis: 'Introduces the Four Foundations of LOS™: Life Intent, Time & Attention, Energy & Resources, and Change & Uncertainty. Explains how routines become an internal operating system.',
      takeaway: 'Your system will look like yours. Sustainable rhythms matter more than rigid templates.',
      keyQuestion: 'What does my life need right now, and what rhythm would help me see it clearly?'
    },
    {
      n: '05',
      part: 'PART 2',
      page: '38',
      title: 'Start – The Power of Authorisation',
      companion: 'Abhi',
      quote: '“Starting is not the same as authorising. Authorisation is the conscious decision to commit limited life energy.”',
      synopsis: 'Abhi carries seven unfinished goals. Srini guides him through the Three Filters: Meaning (Does this matter to me?), Reality (Can it fit my real life?), and Ownership (Will I take full responsibility?).',
      takeaway: 'Two conscious projects will move further than seven unintended ones. Formally authorise your project with a Life Project Charter.',
      keyQuestion: 'Does this project pass the Meaning, Reality, and Ownership filters?'
    },
    {
      n: '06',
      part: 'PART 2',
      page: '44',
      title: 'Plan – Design Your Life Roadmap',
      companion: 'Vani',
      quote: '“A plan is not pressure with good intentions. Design for your hardest realistic week.”',
      synopsis: 'Explores why life plans fail: too vague, ignoring reality, overloading the system. Teaches outcome definition, sequencing instead of stacking, and establishing 3 milestones: Early Marker, Midpoint Shift, Visible Completion.',
      takeaway: 'The most sustainable plan is rarely the most ambitious one. It is the one that survives when life does not cooperate.',
      keyQuestion: 'What progress would genuinely matter over the next 30 to 90 days?'
    },
    {
      n: '07',
      part: 'PART 2',
      page: '50',
      title: 'Act – Execute Without Burnout',
      companion: 'Vishu',
      quote: '“Action is not intensity. It is continuity. Do not ask if the step is big enough—ask if it moves you forward.”',
      synopsis: 'Deconstructs the ‘Hero Mode’ trap (starting intensely on Monday, burning out by Thursday). Introduces Minimum Viable Action™ (MVA™) and reframes interruptions: "Can I re-enter today?"',
      takeaway: 'Mature action pauses without guilt, resumes without drama, and adjusts without self-criticism.',
      keyQuestion: 'What is the smallest meaningful step that can still happen on difficult days?'
    },
    {
      n: '08',
      part: 'PART 2',
      page: '56',
      title: 'Review – Adjust Without Self-Judgement',
      companion: 'Abhi & Vani',
      quote: '“Course correction says: something needs adjusting. Self-judgement says: something is wrong with me.”',
      synopsis: 'A 10-minute weekly review focusing on three vital signals: Energy (draining or growing?), Emotion (tension or calm?), and Progress (directed movement or busy drift?).',
      takeaway: 'Review is awareness applied honestly. You don’t need a complicated dashboard; you need honesty.',
      keyQuestion: 'Am I still aligned with what I chose—or have I quietly drifted away?'
    },
    {
      n: '09',
      part: 'PART 2',
      page: '63',
      title: 'Close – Complete, Learn, and Release',
      companion: 'Abhi & Vishu',
      quote: '“Unclosed projects leak energy. Closure is where experience becomes understanding, and understanding becomes wisdom.”',
      synopsis: 'Closing well across 3 dimensions: Practical Closure (naming what is done), Learning Closure (extracting transferable wisdom), and Emotional Closure (releasing the weight). Closing is not only for success—it is maturity.',
      takeaway: 'Acknowledged effort becomes confidence. What remains unnamed continues to drain mental space.',
      keyQuestion: 'What has reached its natural end and is ready to be released?'
    },
    {
      n: '10',
      part: 'PART 2',
      page: '70',
      title: 'Reset – When Projects Stall or Fall Apart',
      companion: 'Vani',
      quote: '“The project stalled. You did not. RESET transforms endings into intentional new beginnings.”',
      synopsis: 'Vani stopped her morning walks and felt like a failure. Srini teaches her to separate the project from character, read stalling as feedback, and restart smaller with humility.',
      takeaway: 'A smaller commitment that continues is worth more than an ambitious one that collapses every six weeks.',
      keyQuestion: 'Do I need to redesign this project with today’s reality, or consciously release it?'
    },
    {
      n: '11',
      part: 'PART 3',
      page: '81',
      title: 'The Core Life Projects',
      companion: 'Srini’s Village Roots',
      quote: '“Take care of what quietly supports your life. One day you may realise it was supporting far more than you knew.”',
      synopsis: 'Health, key relationships, and inner well-being. Srini shares how childhood in a farming village and military service formed his understanding of 3 lifelong anchors: one hobby for joy, one health practice for strength, one skill for growth.',
      takeaway: 'Core projects are never finished; they require ongoing tending, not crisis intervention.',
      keyQuestion: 'What part of my foundation am I assuming will somehow manage itself?'
    },
    {
      n: '12',
      part: 'PART 3',
      page: '86',
      title: 'Student Life Is a Project',
      companion: 'Vishu',
      quote: '“Earlier generations struggled because opportunities were limited. Your generation lives in a world of abundance: attention is scarce.”',
      synopsis: 'Vishu navigates academic pressure, internships, and AI overload. How to apply the Life Project Cycle to university life: choosing one priority, building self-trust, and moving from busy to intentional.',
      takeaway: 'Student life is not a rehearsal for life; it is where habits, character, and judgement take shape.',
      keyQuestion: 'What am I really trying to achieve in this season of my education?'
    },
    {
      n: '13',
      part: 'PART 3',
      page: '93',
      title: 'Career Is a Multiphase Project',
      companion: 'Abhi',
      quote: '“A career is not one continuous journey. It is a sequence of evolving life projects.”',
      synopsis: 'Abhi identifies the invisible career projects: Growth, Relevance, Identity, Meaning, and Sustainability. The transition from building experience to building the life you want your career to support.',
      takeaway: 'Settled and aligned are not the same thing. Careers change the day your direction becomes conscious.',
      keyQuestion: 'Am I still growing, or am I simply continuing on autopilot?'
    },
    {
      n: '14',
      part: 'PART 3',
      page: '101',
      title: 'Parenting as a Long-Term Project',
      companion: 'Vani',
      quote: '“Parenting is not about controlling every outcome. It is about shaping trust, resilience, and emotional safety over many years.”',
      synopsis: 'Vani realises she was reacting to her children from personal exhaustion. How parenting evolves through distinct seasons; awareness before access with technology; presence over perfection.',
      takeaway: 'Children experience the emotional atmosphere you bring into the home. What stays with them is how they felt in your presence.',
      keyQuestion: 'What phase of life are my children in, and what does this phase need from me?'
    },
    {
      n: '15',
      part: 'PART 4',
      page: '112',
      title: 'AI + Human Judgement',
      companion: 'Srini’s Whiteboard',
      quote: '“AI can help you think. It must never replace your consciousness or judgement.”',
      synopsis: 'Srini draws the circle of AI inside the larger circle of Human Life. The 3 Roles of AI (Amplifier, Accelerator, Adviser) vs. what humans must retain: Meaning, Judgement, Wisdom, Responsibility, Values, Accountability.',
      takeaway: 'The danger isn’t technology; it is using powerful technology without human guardrails.',
      keyQuestion: 'Where am I allowing AI to think for me instead of thinking with me?'
    },
    {
      n: '16',
      part: 'PART 4',
      page: '119',
      title: 'Designing Your Personal AI System',
      companion: 'All Companions',
      quote: '“Most people collect AI tools. They rarely design how those tools fit into their lives.”',
      synopsis: 'The 5 System Layers: Think & Reflect, Learn, Work, Life, and Growth. The AI Learning Loop: Capture → Reflect → Learn → Apply → Evolve. Responsible AI is about self-discipline and wisdom.',
      takeaway: 'The real value of AI is not that it helps you do more—it helps you think more clearly and create space for what matters.',
      keyQuestion: 'How does AI support the life I am consciously choosing to build?'
    },
    {
      n: '17',
      part: 'PART 4',
      page: '124',
      title: 'Leading Life in an AI World',
      companion: 'The Final Session',
      quote: '“The future will become more intelligent. Our challenge is to become wiser.”',
      synopsis: 'Figure 5: Keeping Human at the Centre of an AI-Enabled Life (Survival, Identity, Conscious layers). The journey from Seeing to Knowing, Believing, Doing, and Being.',
      takeaway: 'When purposeful action becomes part of your character, the system quietly disappears. What remains is simply the way you live.',
      keyQuestion: 'What is the next meaningful life project I am being called to lead?'
    }
  ]

  const filtered = selectedPart === 'ALL'
    ? chapters
    : chapters.filter((c) => c.part === selectedPart)

  const active = chapters.find((c) => c.n === activeChapter) || chapters[0]

  return (
    <div className="min-h-screen bg-cream text-navy-950 pt-28 pb-24">
      {/* HEADER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-3xl">
          <p className="section-label mb-2">The Complete Book (166 Pages · 4 Parts)</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-navy-950 mb-4">
            Chapters & Frameworks
          </h1>
          <p className="text-navy-950/70 text-base sm:text-lg font-light leading-relaxed">
            Follow the journeys of Vishu, Abhi, and Vani through all 17 chapters as Dr. Srinivas Reddy Edulakanti 
            unfolds how to transition from reactive living to conscious, structured leadership.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mt-8">
          {parts.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPart(p.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedPart === p.id
                  ? 'bg-navy-950 text-gold shadow-md'
                  : 'bg-white border border-gold/25 text-navy-950/70 hover:bg-gold/10'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </section>

      {/* TWO-COLUMN EXPLORER: LIST ON LEFT, DETAIL ON RIGHT */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Chapter Selector List (5 cols) */}
          <div className="lg:col-span-5 space-y-3 max-h-[750px] overflow-y-auto pr-2">
            {filtered.map((ch) => (
              <div
                key={ch.n}
                onClick={() => setActiveChapter(ch.n)}
                className={`p-4 rounded-2xl cursor-pointer transition-all border ${
                  activeChapter === ch.n
                    ? 'bg-navy-950 text-white border-gold shadow-md scale-[1.01]'
                    : 'bg-white text-navy-950 border-gold/20 hover:border-gold/50 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[11px] font-mono font-bold ${activeChapter === ch.n ? 'text-gold' : 'text-gold-dark'}`}>
                    Chapter {ch.n} · Page {ch.page}
                  </span>
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                    activeChapter === ch.n ? 'bg-gold/20 text-gold-light' : 'bg-navy-950/5 text-navy-950/50'
                  }`}>
                    {ch.part}
                  </span>
                </div>
                <h4 className="font-serif text-base sm:text-lg font-medium leading-snug">
                  {ch.title}
                </h4>
                <div className={`flex items-center gap-1.5 text-xs mt-2 ${
                  activeChapter === ch.n ? 'text-gray-300' : 'text-navy-950/50'
                }`}>
                  <User size={12} />
                  <span>{ch.companion}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Active Chapter Detail Card (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              key={active.n}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="p-8 sm:p-10 rounded-3xl bg-white border border-gold/30 shadow-xl"
            >
              <div className="flex items-center justify-between pb-6 border-b border-gold/20 mb-6">
                <div>
                  <span className="font-mono text-xs text-gold-dark font-bold uppercase tracking-wider">
                    Chapter {active.n} · {active.part} · Page {active.page}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950 mt-1">
                    {active.title}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs text-navy-950/40 block">Companions</span>
                  <span className="font-sans font-semibold text-xs text-navy-950">{active.companion}</span>
                </div>
              </div>

              {/* Quote Block */}
              <blockquote className="p-5 rounded-2xl bg-ivory border-l-4 border-gold italic font-serif text-base sm:text-lg text-navy-950 mb-6 leading-relaxed">
                {active.quote}
              </blockquote>

              {/* Synopsis */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-navy-950/50 font-bold mb-2">
                  Chapter Synopsis
                </h4>
                <p className="text-sm sm:text-base text-navy-950/75 leading-relaxed font-light">
                  {active.synopsis}
                </p>
              </div>

              {/* Practical Takeaway */}
              <div className="mb-6 p-4 rounded-xl bg-gold/10 border border-gold/25">
                <h4 className="text-xs font-mono uppercase tracking-wider text-gold-dark font-bold mb-1 flex items-center gap-1.5">
                  <CheckCircle2 size={14} />
                  <span>The Practical Takeaway</span>
                </h4>
                <p className="text-xs sm:text-sm text-navy-950 font-medium">
                  {active.takeaway}
                </p>
              </div>

              {/* Key Question */}
              <div className="p-4 rounded-xl bg-navy-950 text-white flex items-start gap-3">
                <Bookmark size={18} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gold font-bold">
                    Core Reflective Question
                  </span>
                  <div className="font-serif text-sm sm:text-base text-gold-light mt-0.5">
                    {active.keyQuestion}
                  </div>
                </div>
              </div>

              {/* Chapter Actions */}
              <div className="mt-8 pt-6 border-t border-navy-950/10 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/toolkit"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark hover:text-navy-950 transition-colors"
                >
                  <span>Apply this chapter in the 30-Day Toolkit</span>
                  <ArrowRight size={14} />
                </Link>
                <a
                  href="https://www.amazon.in/dp/B0HRKKLXN2"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono text-amber-800 hover:text-amber-950 font-semibold"
                >
                  Buy book on Amazon (₹299) →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
