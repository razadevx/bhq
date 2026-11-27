"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";

interface CTASectionProps {
  onOpenContact: () => void;
}

export default function CTASection({ onOpenContact }: CTASectionProps) {
  return (
    <section className="py-20 sm:py-28 bg-[#010101] text-white relative overflow-hidden text-center">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#fb8e00]/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -top-24 right-10 w-[350px] h-[350px] bg-[#fb8e00]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Eyebrow Pill with Scroll Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-orange-300 bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#fb8e00] animate-pulse" />
            YOUR NEXT GROWTH CHAPTER STARTS HERE
          </span>
        </motion.div>

        {/* H2 Heading with Scroll Entrance */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="display-h2 text-white mb-6"
        >
          <span className="font-light text-gray-200 block mb-2">Ready to Stop Guessing</span>
          <span className="font-extrabold gradient-heading-accent">
            and Start Growing?
          </span>
        </motion.h2>

        {/* Subtitle & Body with Scroll Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
        >
          <p className="text-lead text-gray-300 max-w-2xl mx-auto mb-4">
            Building a brand from zero, fixing ads that aren&apos;t converting, or scaling a store to the next level — let&apos;s map out exactly how to get you there.
          </p>
          <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto font-normal leading-relaxed mb-10">
            Book a free 30-minute strategy call. You&apos;ll walk away with clear next steps, whether you work with us or not.
          </p>
        </motion.div>

        {/* Centered Dual Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={onOpenContact}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] hover:scale-105 active:scale-95 transition-all duration-300 shadow-2xl shadow-[#fb8e00]/30 group"
          >
            <span>Book My Free Strategy Call</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          <a
            href="https://wa.me/923394115515?text=Hi%20Brands%20Headquarter%2C%20I%20would%20like%20to%20book%20a%20strategy%20call%20for%20my%20brand."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm font-bold bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-white/30 hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-md"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>Message Us on WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
