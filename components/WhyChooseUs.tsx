"use client";

import { motion } from "framer-motion";
import {
  Compass,
  Palette,
  BarChart3,
  Layers,
  FileCheck2,
  Trophy,
} from "lucide-react";

const SYSTEMS = [
  {
    icon: Compass,
    num: "01",
    title: "Strategy first, always.",
    desc: "No ad goes live until we understand your numbers, your customer and your competition.",
    iconColor: "text-[#fb8e00]",
    bgColor: "bg-orange-50",
  },
  {
    icon: Palette,
    num: "02",
    title: "Creative that sells, not just impresses.",
    desc: "Every hook, visual and caption is built on buyer psychology and tested against real data.",
    iconColor: "text-amber-600",
    bgColor: "bg-amber-50",
  },
  {
    icon: BarChart3,
    num: "03",
    title: "Decisions backed by data.",
    desc: "We track every click to every sale, so you know exactly what's working — and what's not.",
    iconColor: "text-zinc-800",
    bgColor: "bg-zinc-100",
  },
  {
    icon: Layers,
    num: "04",
    title: "One team, every channel.",
    desc: "Brand, content, ads and website under one roof. One plan, one point of contact.",
    iconColor: "text-emerald-500",
    bgColor: "bg-emerald-50",
  },
  {
    icon: FileCheck2,
    num: "05",
    title: "Reporting you'll actually read.",
    desc: "Clear dashboards and straight answers. No jargon, no hidden numbers.",
    iconColor: "text-sky-500",
    bgColor: "bg-sky-50",
  },
  {
    icon: Trophy,
    num: "06",
    title: "Paid for growth, not activity.",
    desc: "We measure ourselves on leads, sales and revenue — the numbers that matter to you.",
    iconColor: "text-amber-500",
    bgColor: "bg-amber-50",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-bhq" className="py-24 bg-white relative overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Eyebrow Pill with Scroll Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4"
        >
          <span className="inline-block px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-gray-600 bg-gray-100 border border-gray-200">
            THE BRANDS HEADQUARTER DIFFERENCE
          </span>
        </motion.div>

        {/* Heading & Subtitle with Scroll Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="max-w-3xl mb-14"
        >
          <h2 className="display-h2 text-gray-900">
            <span className="font-light text-gray-700 block mb-1.5">We Don&apos;t Run Campaigns.</span>
            <span className="font-extrabold gradient-heading-accent">
              We Build Growth Systems.
            </span>
          </h2>
          <p className="mt-4 text-lead text-gray-600">
            Anyone can boost a post. Building something that grows month after month takes a system — here&apos;s ours.
          </p>
        </motion.div>

        {/* 6 Bento Grid Cards with Staggered Scroll Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {SYSTEMS.map((item, index) => {
            const Icon = item.icon;
            const staggerDelay = (index % 3) * 0.1;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.55,
                  delay: staggerDelay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="relative p-8 rounded-3xl bg-white border border-gray-200/90 shadow-xs hover:border-[#fb8e00]/50 hover:shadow-2xl hover:shadow-[#fb8e00]/10 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl ${item.bgColor} ${item.iconColor} flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-black text-gray-300 group-hover:text-[#fb8e00] tracking-wider transition-colors">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2.5 group-hover:text-[#fb8e00] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-gray-100 flex items-center gap-1.5 text-[11px] font-bold text-gray-400 group-hover:text-[#fb8e00] transition-colors">
                  <span>Growth Principle {item.num}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
