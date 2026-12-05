"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  BarChart3,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";

interface ClientPortalSectionProps {
  onOpenContact?: () => void;
}

const PORTAL_PILLARS = [
  {
    icon: BarChart3,
    title: "Live ROAS & Spend Telemetry",
    desc: "Watch your Meta, Google & TikTok return on ad spend update in real time — zero hidden numbers.",
  },
  {
    icon: CheckCircle2,
    title: "One-Click Creative Approvals",
    desc: "Review reels, static ads, and copy before launch and approve deliverables in seconds.",
  },
  {
    icon: MessageSquare,
    title: "Direct Squad Communication",
    desc: "Chat directly with your media buyer, strategist, and creative director with <2h response time.",
  },
];

export default function ClientPortalSection({ onOpenContact }: ClientPortalSectionProps) {
  return (
    <section
      id="portal"
      className="py-24 sm:py-28 bg-[#070709] text-white relative overflow-hidden border-y border-white/10"
    >
      {/* Ambient Warm Orange Spotlight Behind Mockup */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] bg-[radial-gradient(circle,rgba(251,142,0,0.16)_0%,rgba(251,142,0,0.04)_45%,transparent_72%)] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-[#fb8e00] bg-white/[0.05] border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#fb8e00] animate-pulse" />
              OUR DIFFERENCE
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="display-h2 text-white mb-4"
          >
            <span className="font-light text-gray-300 block mb-1.5">
              Your Work.
            </span>
            <span className="font-extrabold gradient-heading-accent">
              Your Control.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
            className="text-lead text-gray-400"
          >
            We don&apos;t just work for you — we work{" "}
            <strong className="text-white font-semibold">with you</strong>.
            Everything. Transparent. In your hands.
          </motion.p>
        </div>

        {/* 2-Column Showcase: Phone Mockup + Conversion Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
          {/* Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 45, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            className="lg:col-span-6 flex justify-center"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[360px] rounded-[3rem] bg-zinc-900 p-3 shadow-[0_25px_70px_-15px_rgba(251,142,0,0.28)] border-4 border-zinc-800">
              {/* Dynamic Island / Notch */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30" />

              {/* Screen Content */}
              <div className="relative rounded-[2.5rem] bg-white overflow-hidden text-left p-5 pt-8 shadow-inner border border-gray-100">
                {/* Top Bar */}
                <div className="flex items-center justify-between text-[11px] text-gray-400 font-bold mb-4 pt-1">
                  <span>9:41</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Live Portal</span>
                  </div>
                </div>

                {/* User Greeting */}
                <div className="mb-4">
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">
                    Brands Headquarter OS
                  </span>
                  <h4 className="text-base font-black text-gray-900">
                    Good morning, Partner
                  </h4>
                  <p className="text-[11px] text-gray-500">
                    Here&apos;s what&apos;s happening with your brand
                  </p>
                </div>

                {/* Status Pills */}
                <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                  <div className="p-2 rounded-xl bg-orange-50 border border-orange-100">
                    <span className="text-xs font-black text-[#fb8e00] block">3</span>
                    <span className="text-[9px] font-bold text-gray-500">In Progress</span>
                  </div>
                  <div className="p-2 rounded-xl bg-zinc-100 border border-zinc-200">
                    <span className="text-xs font-black text-zinc-800 block">1</span>
                    <span className="text-[9px] font-bold text-gray-500">Approval</span>
                  </div>
                  <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-100">
                    <span className="text-xs font-black text-emerald-600 block">28</span>
                    <span className="text-[9px] font-bold text-gray-500">Completed</span>
                  </div>
                </div>

                {/* Approval Banner */}
                <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                    <span className="text-[10px] font-bold text-amber-900">
                      1 UGC Reel Awaiting Approval
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-amber-700">Review &rarr;</span>
                </div>

                {/* Team Effort Metrics */}
                <div className="mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                    Your Squad&apos;s Effort This Month
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                      <span className="text-lg font-black text-gray-900 block">214</span>
                      <span className="text-[9px] text-gray-500 font-medium">Tasks Delivered</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                      <span className="text-lg font-black text-emerald-600 block">&lt;2h</span>
                      <span className="text-[9px] text-gray-500 font-medium">Avg Response Time</span>
                    </div>
                  </div>
                </div>

                {/* Live Campaign Status */}
                <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span className="text-gray-700">Meta Advantage+ Spend</span>
                    <span className="text-[#fb8e00]">4.1x ROAS (On Track)</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-gray-200 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#fb8e00] to-[#ffa21a] rounded-full w-[75%]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3 Dark Glass Feature Cards + CTA */}
          <div className="lg:col-span-6 space-y-5 text-left">
            {PORTAL_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="p-6 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-[#fb8e00]/50 transition-all duration-300 flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#fb8e00]/15 border border-[#fb8e00]/30 text-[#fb8e00] flex items-center justify-center shrink-0 group-hover:bg-[#fb8e00] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#fb8e00] transition-colors mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-normal">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="pt-3 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-xs sm:text-sm font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] transition-all duration-300 shadow-lg shadow-[#fb8e00]/25 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Experience the Client Portal Live</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-gray-400 font-medium">
                Included with every BHQ retainer
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
