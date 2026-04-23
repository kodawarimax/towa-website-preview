"use client";

import { motion } from "framer-motion";
import Link from "next/link";

// v1: 静謐の極み — 白地・最小タイポ・円相の微かな線・Apple系極小美
export default function HeroV1() {
  return (
    <div className="min-h-screen bg-[#fafaf8] flex flex-col">
      {/* Minimal nav */}
      <nav className="flex items-center justify-between px-8 py-6">
        <span className="font-serif text-xs tracking-[0.4em] text-[#0a0a0a]/40">灯環</span>
        <div className="flex gap-6">
          <Link href="/v2" className="font-sans text-xs tracking-widest text-[#0a0a0a]/30 hover:text-[#0a0a0a]/60 transition-colors">→ v2</Link>
          <Link href="/v3" className="font-sans text-xs tracking-widest text-[#0a0a0a]/30 hover:text-[#0a0a0a]/60 transition-colors">→ v3</Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 relative">
        {/* Enso circle — extremely subtle */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 800 600"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
        >
          <circle
            cx="400" cy="300" r="220"
            stroke="#0a0a0a" strokeWidth="0.4"
            fill="none" opacity="0.06"
            strokeDasharray="4 8"
          />
          <circle
            cx="400" cy="300" r="160"
            stroke="#0a0a0a" strokeWidth="0.3"
            fill="none" opacity="0.04"
          />
        </svg>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="relative z-10 text-center max-w-lg"
        >
          {/* Ultra-small label */}
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.6em" }}
            transition={{ duration: 2, delay: 0.5 }}
            className="font-sans text-[10px] tracking-[0.6em] text-[#0a0a0a]/30 uppercase mb-12"
          >
            The Eternal Ring of Light
          </motion.p>

          {/* Main title — extreme tracking, ultra-light */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 0.8 }}
            className="font-serif font-normal text-[72px] md:text-[100px] leading-none tracking-[0.15em] text-[#0a0a0a] mb-8"
          >
            灯環
          </motion.h1>

          {/* Hairline divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 1.5 }}
            className="w-16 h-px bg-[#0a0a0a]/20 mx-auto mb-8"
          />

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.8 }}
            className="font-serif text-sm tracking-[0.4em] text-[#0a0a0a]/50"
          >
            灯を、永遠に。
          </motion.p>

          {/* Declaration — very light */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 2.2 }}
            className="font-sans text-xs tracking-wider text-[#0a0a0a]/30 mt-8 leading-loose"
          >
            永遠を、所有しない。永遠を、毎瞬間灯し直す。
          </motion.p>

          {/* Minimal CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.8 }}
            className="mt-16"
          >
            <button className="font-sans text-[10px] tracking-[0.4em] text-[#0a0a0a]/40 border-b border-[#0a0a0a]/20 pb-px hover:text-[#0a0a0a]/70 hover:border-[#0a0a0a]/50 transition-all uppercase">
              waitlist に登録
            </button>
          </motion.div>
        </motion.div>
      </main>

      {/* Bottom label */}
      <footer className="flex items-center justify-center px-8 py-6">
        <span className="font-sans text-[9px] tracking-[0.5em] text-[#0a0a0a]/20 uppercase">
          Hero v1 — 静謐の極み
        </span>
      </footer>
    </div>
  );
}
