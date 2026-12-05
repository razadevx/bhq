"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  BarChart3,
  Layers,
} from "lucide-react";

interface HeroProps {
  onOpenContact: (service?: string) => void;
}

// Two-word rotating pairs to match the "Pure (orange) Profit (white)" aesthetic
const ROTATING_PHRASES = [
  { orange: "Pure", white: "Profit" },
  { orange: "High", white: "ROAS" },
  { orange: "Brand", white: "Growth" },
  { orange: "Market", white: "Scale" },
  { orange: "Sustainable", white: "Revenue" },
];

export default function Hero({ onOpenContact }: HeroProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [fadeState, setFadeState] = useState<"in" | "out">("in");

  // Smooth word rotation timer (2.8s cycle with 180ms ease)
  useEffect(() => {
    const interval = setInterval(() => {
      setFadeState("out");
      setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
        setFadeState("in");
      }, 180);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  const currentPhrase = ROTATING_PHRASES[phraseIndex];

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] h-auto lg:h-[100dvh] max-h-none lg:max-h-[1050px] flex flex-col justify-between items-center overflow-hidden bg-[#010101] text-[#ffffff] pt-20 sm:pt-24 lg:pt-28 pb-9 sm:pb-10 lg:pb-12 select-none"
    >
      {/* ============================================================ */}
      {/* KINETIC AGENCY AMBIENT LIGHTING & ARCHITECTURAL GRID         */}
      {/* ============================================================ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        {/* Animated Primary Warm Amber-Orange Agency Glow (#fb8e00) */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.18, 0.26, 0.18],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 w-[580px] sm:w-[920px] h-[320px] sm:h-[480px] bg-[radial-gradient(ellipse_at_center,rgba(251,142,0,0.22)_0%,rgba(251,142,0,0.06)_50%,transparent_75%)] rounded-full blur-3xl"
        />

        {/* Secondary Subtle Side Rim Glow */}
        <div className="hidden lg:block absolute -bottom-24 right-1/4 w-[420px] h-[260px] bg-[radial-gradient(circle,rgba(251,142,0,0.12)_0%,transparent_70%)] rounded-full blur-3xl" />

        {/* Deep pure black peripheral vignette (#010101) */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_20%,#010101_95%)]" />

        {/* Subtle, architectural hairline grid pattern */}
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_45%,black_40%,transparent_100%)]" />
      </div>

      {/* ============================================================ */}
      {/* FLOATING DESKTOP AGENCY TELEMETRY CARDS (XL+ VIEWPORTS)      */}
      {/* ============================================================ */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="hidden xl:flex flex-col gap-3 absolute left-8 2xl:left-16 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-52 p-4 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Peak Blended ROAS
            </span>
            <TrendingUp className="w-4 h-4 text-[#fb8e00]" />
          </div>
          <div className="text-2xl font-black text-white tracking-tight">
            4.1x <span className="text-xs font-semibold text-[#fb8e00]">in 90 Days</span>
          </div>
          <div className="mt-2 h-1 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#fb8e00] to-[#ffb03a]" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="w-52 p-4 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-2xl"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#fb8e00]/15 border border-[#fb8e00]/30 flex items-center justify-center text-[#fb8e00]">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">7 Core Services</div>
              <div className="text-[10px] text-gray-400">Strategy to Checkout</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="hidden xl:flex flex-col gap-3 absolute right-8 2xl:right-16 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="w-52 p-4 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Client Revenue Scale
            </span>
            <BarChart3 className="w-4 h-4 text-[#fb8e00]" />
          </div>
          <div className="text-2xl font-black text-white tracking-tight">
            PKR 3Cr+ <span className="text-xs font-semibold text-gray-400">Single Brand</span>
          </div>
          <div className="mt-1.5 text-[10px] text-gray-400 font-medium">
            Tracked via CAPI &amp; GA4
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
          className="w-52 p-4 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-2xl"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Free 30-Min Audit</div>
              <div className="text-[10px] text-gray-400">Zero-Obligation Roadmap</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* ============================================================ */}
      {/* COMMANDING AGENCY HERO TYPOGRAPHY & CONVERSION FUNNEL        */}
      {/* ============================================================ */}
      <div className="relative my-auto flex flex-col items-center text-center px-4 sm:px-6 max-w-4xl w-full z-10 py-3 sm:py-4">
        {/* Eyebrow Meta Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 sm:mb-7"
        >
          <div className="inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium tracking-wide text-gray-300 bg-white/[0.05] border border-white/10 backdrop-blur-md shadow-inner">
            <span className="w-1.5 h-1.5 rounded-full bg-[#fb8e00] animate-pulse" />
            <span className="text-white font-medium">Pakistan&apos;s Premier Performance &amp; Creative Agency</span>
            <span className="hidden sm:inline text-white/20">•</span>
            <span className="hidden sm:inline text-gray-300">Meta &amp; Google Certified Partner</span>
          </div>
        </motion.div>

        {/* Monumental Agency 3-Line Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="text-[1.95rem] sm:text-4xl md:text-5xl lg:text-[3.8rem] xl:text-[4.2rem] font-extrabold tracking-[-0.03em] text-[#ffffff] leading-[1.08] mb-5 sm:mb-6 max-w-4xl"
        >
          The Agency <br />
          Behind 8-Figure <br />
          <span className="inline-block">
            <span
              className={`inline-block transition-all duration-200 ease-out transform ${
                fadeState === "in"
                  ? "opacity-100 translate-y-0 filter-none"
                  : "opacity-0 -translate-y-2 blur-[2px]"
              }`}
            >
              <span className="text-[#fb8e00] drop-shadow-[0_0_35px_rgba(251,142,0,0.4)]">
                {currentPhrase.orange}{" "}
              </span>
              <span className="text-[#ffffff]">
                {currentPhrase.white}
              </span>
            </span>
          </span>
        </motion.h1>

        {/* Punchy, Direct-Response Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs sm:text-sm md:text-base text-gray-300 font-normal max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-8"
        >
          We engineer high-converting campaigns, conversion-first creative, and dedicated retention systems that turn customer attention into sustainable revenue. No juggling vendors. No excuses. Just measurable results.
        </motion.p>

        {/* High-Converting Agency Dual CTAs with Shimmer Sweep */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8"
        >
          <button
            onClick={() => onOpenContact("Free Strategy Call")}
            className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm md:text-base font-bold bg-[#fb8e00] text-[#ffffff] hover:bg-[#e07d00] shadow-lg shadow-[#fb8e00]/30 hover:shadow-xl hover:shadow-[#fb8e00]/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg]" />
            <span className="relative z-10">Book a Free Strategy Call</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 transition-transform" />
          </button>
          <a
            href="#case-studies"
            className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm md:text-base font-semibold bg-white/[0.06] backdrop-blur-md border border-white/15 text-white hover:text-white hover:border-[#fb8e00]/50 hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-sm"
          >
            See Our Results →
          </a>
        </motion.div>

        {/* Agency Social Proof & Trust Credentials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.34 }}
          className="text-xs sm:text-[13px] text-gray-300 font-medium tracking-wide flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 pt-4 sm:pt-5 border-t border-white/10 w-full max-w-3xl mb-3 sm:mb-4"
        >
          <span className="text-[#fb8e00] font-bold tracking-widest">★★★★★</span>
          <span className="font-semibold text-white">200+ Brands Scaled</span>
          <span className="text-white/20">•</span>
          <span className="text-gray-300">PKR 500M+ Ad Spend</span>
          <span className="text-white/20">•</span>
          <span className="text-gray-300">Lahore</span>
          <span className="text-white/20">•</span>
          <span className="text-[#fb8e00] font-semibold">Karachi (Main Branch)</span>
          <span className="text-white/20">•</span>
          <span className="text-gray-300">Islamabad</span>
        </motion.div>
      </div>

      {/* Subtle Downward Scroll Indicator */}
      <div className="relative z-10 flex justify-center items-center pb-2 sm:pb-3">
        <a
          href="#trusted-by"
          aria-label="Scroll down to explore"
          className="p-1.5 rounded-full text-gray-400 hover:text-[#fb8e00] transition-colors animate-bounce"
        >
          <ChevronDown className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
