import React from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  Globe,
  Mail,
  MapPin,
  CheckCircle2,
  BookOpen,
  Shield,
  Heart,
  Sparkles,
  ArrowUpRight
} from 'lucide-react'

export default function AuthorPage() {
  const careerHighlights = [
    {
      title: 'Indian Air Force Veteran',
      desc: 'Served the nation with military discipline, learning resilience, leadership under pressure, and physical and mental rigor.'
    },
    {
      title: 'Global Technology Leader & CTO',
      desc: 'Nearly three decades translating enterprise strategy into execution across aerospace, manufacturing, BFSI, and technology services.'
    },
    {
      title: 'PMI-Certified Practitioner (PMP & PgMP)',
      desc: 'Decades managing multimillion-dollar project portfolios and high-performing cross-cultural global teams in uncertain environments.'
    },
    {
      title: 'Creator of LOS™ & LIAP™',
      desc: 'Pioneered The Life Operating System™ and Life Is a Project™ to bring project management wisdom to human life.'
    }
  ]

  const lifeLessons = [
    {
      season: 'The Farming Village Roots',
      lesson: 'Watching his father plan crop seasons, water, protect, and reflect on harvests without ever calling it "project management", learning that every season has structure.'
    },
    {
      season: 'The Armed Forces & Languages',
      lesson: 'Overcoming early language barriers in English and Hindi (coming from a Telugu mother tongue), discovering that execution does not wait for perfect readiness—confidence grows by speaking.'
    },
    {
      season: 'Corporate Boardrooms to Living',
      lesson: 'Observing that while organizations rely on sophisticated systems for business outcomes, capable individuals often manage their personal lives through default and reaction.'
    }
  ]

  return (
    <div className="min-h-screen bg-cream text-navy-950 pt-28 pb-24">
      {/* HEADER & MAIN PROFILE HERO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Author Photo with Golden Ambient Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group max-w-sm w-full">
              {/* Gold gradient drop shadow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-600 via-gold to-yellow-300 rounded-3xl transform rotate-3 group-hover:rotate-0 transition-transform duration-500 blur-sm opacity-70"></div>
              
              {/* The User-Pasted Author Photo */}
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-navy-950">
                <img
                  src="/author.jpg"
                  alt="Dr. Srinivas Reddy Edulakanti - Official Portrait"
                  className="w-full h-auto object-cover object-top aspect-[4/5] hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Status Badge */}
              <div className="absolute -bottom-4 right-4 z-20 bg-navy-950 text-white px-4 py-2 rounded-2xl border border-gold/40 shadow-xl flex items-center gap-2">
                <Shield size={16} className="text-gold" />
                <span className="text-xs font-mono font-bold text-gold-light">Indian Air Force Veteran</span>
              </div>
            </div>
          </motion.div>

          {/* Author Bio Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold-dark text-xs font-mono uppercase tracking-wider mb-4 font-bold">
              About the Author
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-navy-950 mb-3 leading-tight">
              Dr. Srinivas <br />
              <em className="text-gold-dark font-normal">Reddy Edulakanti</em>
            </h1>
            <p className="font-mono text-sm text-navy-950/60 uppercase tracking-widest mb-6 font-semibold">
              Transformation Strategist · Global Technology Leader · Author
            </p>

            <p className="text-navy-950/80 text-base sm:text-lg font-light leading-relaxed mb-6">
              Dr. Srinivas Reddy Edulakanti is an Indian Air Force veteran, global technology leader, and transformation strategist 
              with nearly three decades of experience leading complex enterprise initiatives across aerospace, manufacturing, BFSI, 
              and global technology services.
            </p>

            <div className="p-5 rounded-2xl bg-white border border-gold/25 shadow-sm mb-8 space-y-2 text-sm text-navy-950/80 font-light">
              <p>
                A PMI-certified Project and Program Management practitioner, he has worked closely with CXOs, leadership teams, 
                and global organisations to translate strategy into execution, navigate complexity, and build resilient businesses at scale.
              </p>
              <p className="font-serif italic text-navy-950 font-medium pt-1">
                “Over the years, one insight became impossible to ignore: the structured thinking used to manage complex projects 
                professionally was rarely applied to the most important project of all—life itself.”
              </p>
            </div>

            {/* Direct Contact Bar */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="mailto:srinivasreddy.edulakanti@gmail.com"
                className="px-5 py-3 rounded-full text-xs font-semibold bg-navy-950 text-white hover:bg-navy-900 transition-all flex items-center gap-2 shadow-sm"
              >
                <Mail size={15} className="text-gold" />
                <span>srinivasreddy.edulakanti@gmail.com</span>
              </a>
              <a
                href="https://www.liap.org"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-full text-xs font-semibold bg-white border border-gold/30 text-navy-950 hover:bg-gold/10 transition-all flex items-center gap-2"
              >
                <Globe size={15} className="text-gold-dark" />
                <span>www.liap.org</span>
                <ArrowUpRight size={13} />
              </a>
              <div className="flex items-center gap-1.5 text-xs text-navy-950/60 font-mono px-3 py-2">
                <MapPin size={15} className="text-gold-dark" />
                <span>Hyderabad, India</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CREDENTIALS & PILLARS */}
      <section className="py-16 bg-ivory border-y border-gold/20 mb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="section-label mb-2">Professional Foundations</p>
            <h2 className="font-serif text-3xl font-medium text-navy-950">
              Leadership & Credentials
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerHighlights.map((c) => (
              <div
                key={c.title}
                className="p-6 rounded-3xl bg-white border border-gold/20 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-navy-950 text-gold flex items-center justify-center mb-4">
                    <CheckCircle2 size={20} />
                  </div>
                  <h4 className="font-sans font-bold text-base text-navy-950 mb-2">{c.title}</h4>
                  <p className="text-xs text-navy-950/70 font-light leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE STORY THAT WAS ALWAYS THERE */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="section-label mb-2">Lived Experience</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950">
            A Story That Was Always There
          </h2>
          <p className="text-sm text-navy-950/70 mt-2 font-light">
            “I did not invent this. I simply recognised what was already there in the fields, in military service, and in human life.”
          </p>
        </div>

        <div className="space-y-6">
          {lifeLessons.map((l) => (
            <div
              key={l.season}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-gold/25 shadow-sm"
            >
              <span className="font-mono text-xs uppercase tracking-wider text-gold-dark font-bold block mb-2">
                {l.season}
              </span>
              <p className="text-sm sm:text-base text-navy-950/80 font-light leading-relaxed">
                {l.lesson}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PHILOSOPHY & WHAT WE LEAVE BEHIND */}
      <section className="py-20 bg-navy-950 text-white mb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-gold font-bold block mb-3">
            The Author’s Inquiry
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium mb-6 leading-tight">
            “What do we leave behind after a lifetime of building careers, completing projects, and achieving success?”
          </h2>
          <div className="space-y-3 text-sm sm:text-base text-gray-300 font-light max-w-2xl mx-auto leading-relaxed mb-8">
            <p>Projects are completed. Careers eventually come to an end. Titles are passed on.</p>
            <p>
              <strong className="text-white font-medium">
                But ideas, values, wisdom, and the lives we influence can continue long after we are gone.
              </strong>
            </p>
            <p className="pt-2 text-gold-light italic font-serif">
              “This book is my attempt to leave behind something of lasting value: a practical way of thinking that helps people lead life more consciously.”
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-navy-900 border border-gold/30 max-w-lg mx-auto">
            <div className="text-xs font-mono text-gold uppercase tracking-wider font-bold mb-1">
              Book Availability
            </div>
            <div className="text-sm text-white font-medium">
              Notion Press · Paperback ₹299 · Hardcase ₹499 · 166 Pages
            </div>
            <a
              href="https://www.amazon.in/dp/B0HRKKLXN2"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold bg-gradient-to-r from-amber-500 via-gold to-yellow-400 text-navy-950 hover:shadow-lg transition-all"
            >
              <span>Buy on Amazon</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* DECLARATION OF AI USE STATEMENT (PAGE 151) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-3xl bg-ivory border border-gold/30 text-xs text-navy-950/75 leading-relaxed">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-navy-950 font-bold mb-3">
            <Sparkles size={16} className="text-gold-dark" />
            <span>Declaration of AI Use (Book Page 151)</span>
          </div>
          <p className="mb-2">
            In the interest of transparency, the author notes that AI tools were used selectively to support aspects of manuscript refinement (structure brainstorming, grammar, and reflective prompt formatting).
          </p>
          <p className="font-semibold text-navy-950">
            Human Authorship Statement: The core intellectual content, philosophy, frameworks (LOS™, LPC™, LWoW™), and narrative direction originate entirely from the author. AI systems are tools that may assist the creative process; they are not authors of human judgement, lived experience, or conscious intent.
          </p>
        </div>
      </section>
    </div>
  )
}
