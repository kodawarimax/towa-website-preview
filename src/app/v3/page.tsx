"use client";

import { motion } from "framer-motion";
import Link from "next/link";

// v3: 赤富士の灯 — 墨×朱の日本画的レイアウト・富士山+巡礼路ビジュアル
export default function HeroV3() {
  return (
    <div className="min-h-screen bg-[#1c1c1c] flex flex-col overflow-hidden">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-6 relative z-20">
        <span className="font-serif text-xs tracking-[0.4em] text-[#f0ede8]/50">灯環 TOWA</span>
        <div className="flex gap-6">
          <Link href="/v1" className="font-sans text-xs tracking-widest text-[#f0ede8]/30 hover:text-[#f0ede8]/60 transition-colors">← v1</Link>
          <Link href="/v2" className="font-sans text-xs tracking-widest text-[#f0ede8]/30 hover:text-[#f0ede8]/60 transition-colors">← v2</Link>
        </div>
      </nav>

      <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        {/* Left: Fuji SVG illustration */}
        <div className="relative md:w-1/2 flex items-end justify-center pb-0 min-h-[300px] md:min-h-0">
          <svg
            viewBox="0 0 500 400"
            className="w-full h-full absolute inset-0"
            preserveAspectRatio="xMidYMax meet"
          >
            {/* Sky gradient */}
            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1c1c1c" />
                <stop offset="60%" stopColor="#3d1a1a" />
                <stop offset="100%" stopColor="#8b1a1a" stopOpacity="0.6" />
              </linearGradient>
              <linearGradient id="fujiGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fafaf8" stopOpacity="0.9" />
                <stop offset="40%" stopColor="#c0392b" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#8b1a1a" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            <rect width="500" height="400" fill="url(#skyGrad)" />

            {/* Moon / sun disc */}
            <motion.circle
              cx="380" cy="100" r="45"
              fill="#c0392b" opacity="0.6"
              animate={{ opacity: [0.5, 0.7, 0.5] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <circle cx="380" cy="100" r="43" fill="none" stroke="#c9a84c" strokeWidth="0.5" opacity="0.4" />

            {/* Fuji silhouette */}
            <motion.path
              d="M 50 400 L 200 120 L 250 80 L 300 120 L 450 400 Z"
              fill="url(#fujiGrad)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
            />
            {/* Snow cap */}
            <path
              d="M 220 130 L 250 80 L 280 130 Z"
              fill="#fafaf8" opacity="0.8"
            />

            {/* Pilgrimage path dots */}
            {[
              [100, 380], [120, 360], [145, 335], [165, 305],
              [185, 275], [205, 250], [225, 220],
            ].map(([x, y], i) => (
              <motion.circle
                key={i}
                cx={x} cy={y} r="2.5"
                fill="#c9a84c"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.9, 0.4] }}
                transition={{ duration: 1, delay: i * 0.3, repeat: Infinity, repeatDelay: 2 }}
              />
            ))}

            {/* Torii gate silhouette */}
            <g opacity="0.5" transform="translate(70, 320)">
              <rect x="0" y="0" width="60" height="4" fill="#c0392b" />
              <rect x="5" y="-8" width="50" height="3" fill="#c0392b" />
              <rect x="8" y="-8" width="3" height="45" fill="#c0392b" />
              <rect x="49" y="-8" width="3" height="45" fill="#c0392b" />
            </g>
          </svg>
        </div>

        {/* Right: Text content */}
        <div className="relative z-10 md:w-1/2 flex flex-col justify-center px-8 md:px-16 py-16">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            {/* Vertical label */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-px h-12 bg-[#c0392b]" />
              <p className="font-sans text-[10px] tracking-[0.5em] text-[#c0392b]/80 uppercase">
                Japan, Re-lit. Forever.
              </p>
            </div>

            {/* Main title */}
            <h1 className="font-serif text-7xl md:text-8xl tracking-widest text-[#fafaf8] mb-2 leading-none">
              灯環
            </h1>
            <p className="font-sans text-sm tracking-[0.6em] text-[#c9a84c] mb-10 uppercase">
              TOWA
            </p>

            {/* Tagline in vermilion */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="font-serif text-2xl text-[#c0392b] tracking-wider mb-4"
            >
              灯を、永遠に。
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="font-sans text-xs text-[#f0ede8]/40 tracking-wider leading-loose mb-12"
            >
              永遠を、所有しない。<br />
              永遠を、毎瞬間灯し直す。
            </motion.p>

            {/* Seal-like CTA */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2 }}
              className="flex items-center gap-6"
            >
              <button className="relative px-8 py-3 bg-[#c0392b] text-[#fafaf8] font-sans text-xs tracking-[0.3em] uppercase hover:bg-[#8b1a1a] transition-colors">
                巡礼に参加する
              </button>
              <div className="w-10 h-10 border border-[#c9a84c]/40 flex items-center justify-center">
                <span className="font-serif text-xs text-[#c9a84c]/60">灯</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>

      {/* Bottom label */}
      <footer className="flex items-center justify-center px-8 py-4 relative z-20">
        <span className="font-sans text-[9px] tracking-[0.5em] text-[#f0ede8]/20 uppercase">
          Hero v3 — 赤富士の灯
        </span>
      </footer>
    </div>
  );
}
