"use client";

import { motion } from "framer-motion";
import { Search, Compass, Rocket, Sliders, TrendingUp } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "1. Discover",
    name: "Discover",
    icon: Search,
    desc: "We audit your brand, ads, website and competitors to find where the money is leaking.",
    tag: "Audit Phase",
  },
  {
    step: "02",
    title: "2. Plan",
    name: "Plan",
    icon: Compass,
    desc: "You get a custom growth roadmap: positioning, channels, creative direction and targets.",
    tag: "Roadmap",
  },
  {
    step: "03",
    title: "3. Launch",
    name: "Launch",
    icon: Rocket,
    desc: "Our creative and media teams go live with content, campaigns and site fixes.",
    tag: "Execution",
  },
  {
    step: "04",
    title: "4. Optimize",
    name: "Optimize",
    icon: Sliders,
    desc: "Weekly testing on creatives, audiences and offers to drive cost per customer down.",
    tag: "Testing",
  },
  {
    step: "05",
    title: "5. Scale",
    name: "Scale",
    icon: TrendingUp,
    desc: "Once we find what wins, we pour fuel on it — more budget, more channels, more cities.",
    tag: "Scale",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="py-24 sm:py-28 bg-[#070709] text-white relative overflow-hidden border-y border-white/10"
    >
      {/* Subtle Radial Orange Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[360px] bg-[radial-gradient(ellipse_at_center,rgba(251,142,0,0.1)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with Scroll Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.05] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#fb8e00] animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#fb8e00]">
              HOW WE WORK
            </span>
          </div>

          {/* Heading */}
          <h2 className="display-h2 text-white">
            <span className="font-light text-gray-300">
              From First Call to Full Scale{" "}
            </span>
            <span className="font-extrabold gradient-heading-accent-warm">
              in 5 Steps
            </span>
          </h2>
          <p className="mt-4 text-lead text-gray-400">
            A battle-tested scaling framework engineered to eliminate guesswork and deliver predictable, compound revenue.
          </p>
        </motion.div>

        {/* Connected 5-Step Funnel Cards */}
        <div className="relative">
          {/* Desktop Animated Horizontal Connector Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-px bg-gradient-to-r from-white/10 via-[#fb8e00]/60 to-white/10 origin-left pointer-events-none"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10">
            {STEPS.map((s, index) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 45, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="relative flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-white/[0.03] backdrop-blur-md border border-white/10 hover:border-[#fb8e00]/60 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-[#fb8e00]/10 transition-all duration-300 group"
                >
                  <div>
                    {/* Step header */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#fb8e00] to-[#ffb03a]">
                        {s.step}
                      </span>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/[0.06] text-gray-300 border border-white/10 group-hover:border-[#fb8e00]/40 group-hover:text-[#fb8e00] transition-colors">
                        {s.tag}
                      </span>
                    </div>

                    <div className="w-11 h-11 rounded-2xl bg-[#fb8e00]/15 border border-[#fb8e00]/30 flex items-center justify-center text-[#fb8e00] mb-4 group-hover:bg-[#fb8e00] group-hover:text-white transition-all duration-300 group-hover:scale-110">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#fb8e00] transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-normal">
                      {s.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-white/10 flex items-center gap-1.5 text-[11px] font-bold text-gray-500 group-hover:text-[#fb8e00] transition-colors">
                    <span>Step {s.step}</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
