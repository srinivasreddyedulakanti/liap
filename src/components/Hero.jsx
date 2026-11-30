import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRightCircle, Star, BookOpen, Compass } from 'lucide-react'

export default function Hero() {
  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    })
  }

  return (
    <section 
      id="home" 
      className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)' }}
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 mix-blend-multiply"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260518_003132_8b7edcb6-c64d-4a52-a9ca-879942e122ad.mp4"
      />

      {/* Hero Content Block */}
      <div 
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-center"
        style={{ paddingTop: 'clamp(40px, 8vw, 72px)' }}
      >
        <div style={{ maxWidth: '560px' }}>
          
          <motion.h1
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.65rem, 5vw, 3rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              color: 'var(--color-text)',
              marginBottom: '24px'
            }}
          >
            <Star size={28} className="inline-block relative -top-[2px] mr-2" color="var(--color-text)" />
            Manage Your Life
            <br />
            <BookOpen size={28} className="inline-block relative -top-[2px] mx-2" color="var(--color-text)" />
            With Practical Systems
            <br />
            <Compass size={28} className="inline-block relative -top-[2px] mr-2" color="var(--color-text)" />
            For A Non-Stop World
          </motion.h1>

          <motion.p
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            style={{
              fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
              lineHeight: 1.65,
              opacity: 0.8,
              maxWidth: '560px',
              marginBottom: '40px'
            }}
          >
            Zero stress, total control. <em>Life Is a Project™</em> keeps you covered with unbreakable structures, conscious routines, and pro-grade tools for everyday success.
          </motion.p>

          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <button
              onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center justify-between transition-all duration-300 hover:scale-[1.04] hover:brightness-110 active:scale-95"
              style={{
                background: 'var(--color-accent)',
                color: 'white',
                borderRadius: '50px',
                padding: '17px 24px',
                fontWeight: 600,
                fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                boxShadow: '0 4px 24px rgba(115,66,226,0.28)',
                minWidth: '210px',
                gap: '32px'
              }}
            >
              <span>Explore the Book</span>
              <ArrowRightCircle size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
