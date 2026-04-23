"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef } from "react";

// v2: 神秘の輪 — 深い紺×金の一筆円環アニメーション・神社の灯明モチーフ
export default function HeroV2() {
  return (
    <div className="min-h-screen bg-[#0d1024] flex flex-col overflow-hidden">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-6 relative z-20">
        <span className="font-serif text-xs tracking-[0.4em] text-[#c9a84c]/60">灯環 TOWA</span>
        <div className="flex gap-6">
          <Link href="/v1" className="font-sans text-xs tracking-widest text-[#c9a84c]/30 hover:text-[#c9a84c]/60 transition-colors">← v1</Link>
          <Link href="/v3" className="font-sans text-xs tracking-widest text-[#c9a84c]/30 hover:text-[#c9a84c]/60 transition-colors">→ v3</Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 relative">
        {/* Animated rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {/* Outer slow ring */}
          <motion.svg
            className="absolute w-[700px] h-[700px]"
            viewBox="0 0 700 700"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="350" cy="350" r="320" stroke="#c9a84c" strokeWidth="0.5" fill="none" opacity="0.2"
              strokeDasharray="6 20" />
          </motion.svg>

          {/* Middle ring */}
          <motion.svg
            className="absolute w-[500px] h-[500px]"
            viewBox="0 0 500 500"
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="250" cy="250" r="230" stroke="#c9a84c" strokeWidth="1" fill="none" opacity="0.3"
              strokeDasharray="2 12" />
          </motion.svg>

          {/* Inner glowing ring */}
          <motion.svg
            className="absolute w-[300px] h-[300px]"
            viewBox="0 0 300 300"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="150" cy="150" r="130" stroke="#c9a84c" strokeWidth="1.5" fill="none" opacity="0.6" />
            {/* Gold dots on ring */}
            {[0, 60, 120, 180, 240, 300].map((angle) => {
              const rad = (angle * Math.PI) / 180;
              const x = 150 + 130 * Math.cos(rad);
              const y = 150 + 130 * Math.sin(rad);
              return <circle key={angle} cx={x} cy={y} r="2" fill="#c9a84c" opacity="0.8" />;
            })}
          </motion.svg>

          {/* Core glow */}
          <motion.div
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-6 h-6 rounded-full bg-[#c9a84c]"
            style={{ boxShadow: "0 0 30px 15px rgba(201,168,76,0.3), 0 0 80px 40px rgba(201,168,76,0.1)" }}
          />
        </div>

        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="relative z-10 text-center max-w-xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="font-sans text-[10px] tracking-[0.5em] text-[#c9a84c]/60 uppercase mb-8"
          >
            The Eternal Ring of Light
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.2 }}
            className="font-serif text-6xl md:text-8xl tracking-[0.2em] text-[#fafaf8] mb-4"
          >
            灯環
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="font-sans text-sm tracking-[0.5em] text-[#c9a84c] mb-10 uppercase"
          >
            TOWA
          </motion.p>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="font-serif text-xl text-[#fafaf8]/70 tracking-[0.2em] mb-4"
          >
            灯を、永遠に。
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4 }}
            className="font-sans text-xs text-[#fafaf8]/30 tracking-wider leading-loose"
          >
            永遠を、所有しない。永遠を、毎瞬間灯し直す。
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8 }}
            className="mt-12 flex flex-col sm:flex-row gap-3 justify-center"
          >
            <button className="px-8 py-3 border border-[#c9a84c]/50 text-[#c9a84c] font-sans text-xs tracking-[0.3em] uppercase hover:bg-[#c9a84c]/10 transition-colors">
              Waitlist 登録
            </button>
          </motion.div>
        </motion.div>
      </main>

      {/* Bottom label */}
      <footer className="flex items-center justify-center px-8 py-6 relative z-20">
        <span className="font-sans text-[9px] tracking-[0.5em] text-[#c9a84c]/20 uppercase">
          Hero v2 — 神秘の輪
        </span>
      </footer>
    </div>
  );
}
