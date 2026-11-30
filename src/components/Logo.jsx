import React from 'react'
import { Link } from 'react-router-dom'

/**
 * Authentic Book-Matched Brand Logo for:
 * "The LIFE OPERATING SYSTEM™"
 * and "LIFE IS A PROJECT™"
 * 
 * Features:
 * - Signature "LIFE" typography with the iconic inverted gold triangle in the letter 'I'
 * - Stylized Mountain Summit + Pathway + Flag symbol (from the book cover)
 * - Clean responsive layouts for navbar, hero, and footer
 */

export function MountainLogoIcon({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform duration-300 group-hover:scale-105 ${className}`}
      aria-label="Life Is A Project Mountain Logo"
    >
      <defs>
        <linearGradient id="mnt-gold" x1="10" y1="90" x2="90" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="50%" stopColor="#E5A93C" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
      </defs>

      {/* Outer Peak (Left & Right slopes) */}
      <path
        d="M 12 82 L 50 18 L 88 82"
        stroke="url(#mnt-gold)"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Inner Summit Ridge / Smaller peak */}
      <path
        d="M 38 82 L 50 60 L 62 82"
        stroke="url(#mnt-gold)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Winding Path through the mountain */}
      <path
        d="M 28 82 Q 40 70 50 60 T 68 45 L 50 18"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeDasharray="3 3"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Flag at Summit */}
      <path
        d="M 50 18 V 8 L 62 13 L 50 18 Z"
        fill="url(#mnt-gold)"
        stroke="url(#mnt-gold)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LifeTypoLogo({ size = 'md', isDark = false, className = '' }) {
  const isSm = size === 'sm'
  const isLg = size === 'lg'

  return (
    <div className={`flex flex-col select-none leading-none ${className}`}>
      {/* "The" with side accent rules */}
      <div className="flex items-center gap-1.5 justify-center mb-0.5">
        <span className={`h-[1px] w-3 ${isDark ? 'bg-gold/60' : 'bg-gold'}`}></span>
        <span
          className={`font-serif italic tracking-wider uppercase ${
            isSm ? 'text-[9px]' : isLg ? 'text-xs' : 'text-[10px]'
          } ${isDark ? 'text-gold-light' : 'text-gold-dark'}`}
        >
          The
        </span>
        <span className={`h-[1px] w-3 ${isDark ? 'bg-gold/60' : 'bg-gold'}`}></span>
      </div>

      {/* "L I F E" with signature inverted gold triangle in 'I' */}
      <div className="flex items-center justify-center tracking-tight font-sans font-black">
        <span
          className={`${
            isSm ? 'text-lg' : isLg ? 'text-3xl' : 'text-xl sm:text-2xl'
          } ${isDark ? 'text-white' : 'text-navy-950'} font-black tracking-tighter`}
        >
          L
        </span>

        {/* 'I' with inverted triangle accent */}
        <span
          className={`relative inline-flex flex-col items-center mx-[1.5px] ${
            isSm ? 'w-2.5 h-4.5' : isLg ? 'w-4 h-7' : 'w-3 h-5 sm:h-6'
          }`}
        >
          {/* Inverted triangle at top of I */}
          <svg
            viewBox="0 0 20 16"
            fill="none"
            className={`w-full ${isSm ? 'h-2' : isLg ? 'h-3.5' : 'h-2.5 sm:h-3'} mb-[1px]`}
          >
            <path d="M 1 1 H 19 L 10 15 Z" fill="#E5A93C" />
          </svg>
          {/* Vertical stem */}
          <span
            className={`w-[60%] flex-1 rounded-[1px] ${
              isDark ? 'bg-white' : 'bg-navy-950'
            }`}
          ></span>
        </span>

        <span
          className={`${
            isSm ? 'text-lg' : isLg ? 'text-3xl' : 'text-xl sm:text-2xl'
          } ${isDark ? 'text-white' : 'text-navy-950'} font-black tracking-tighter`}
        >
          FE
        </span>
      </div>

      {/* "OPERATING SYSTEM™" */}
      <div className="flex items-center justify-center mt-0.5">
        <span
          className={`font-sans font-bold tracking-[0.14em] uppercase ${
            isSm ? 'text-[8px]' : isLg ? 'text-[11px]' : 'text-[9px] sm:text-[10px]'
          } ${isDark ? 'text-gray-200' : 'text-navy-900'}`}
        >
          OPERATING SYSTEM<sup className="text-gold font-normal text-[7px] ml-0.5">™</sup>
        </span>
      </div>
    </div>
  )
}

export default function Logo({
  size = 'md',
  isDark = false,
  showSubline = true,
  className = '',
}) {
  return (
    <Link
      to="/"
      className={`flex items-center gap-2.5 group select-none text-left no-underline ${className}`}
    >
      {/* Mountain & Summit Icon Container */}
      <div
        className={`rounded-xl flex items-center justify-center p-1.5 shadow-sm transition-all duration-300 group-hover:shadow-gold/20 ${
          isDark
            ? 'bg-gradient-to-br from-navy-900 to-navy-950 border border-gold/30'
            : 'bg-gradient-to-br from-navy-950 to-navy-900 border border-gold/25'
        }`}
      >
        <MountainLogoIcon size={size === 'lg' ? 36 : size === 'sm' ? 26 : 30} />
      </div>

      {/* Typography Block */}
      <div className="flex flex-col">
        <LifeTypoLogo size={size} isDark={isDark} />
        {showSubline && (
          <div className="flex items-center gap-1.5 mt-0.5">
            <span
              className={`font-mono font-bold tracking-[0.16em] uppercase text-[8px] sm:text-[9px] ${
                isDark ? 'text-gold-light' : 'text-gold-dark'
              }`}
            >
              LIFE IS A PROJECT<sup className="text-[7px]">™</sup>
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}
