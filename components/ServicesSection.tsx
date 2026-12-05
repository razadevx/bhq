"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Share2,
  Video,
  Palette,
  Users,
  ShoppingBag,
  Search,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { SERVICES_DATA } from "@/lib/services-data";

interface ServicesSectionProps {
  onOpenContact: (serviceTitle?: string) => void;
}

const SERVICE_ICONS: Record<string, React.ElementType> = {
  "performance-marketing": TrendingUp,
  "social-media-management": Share2,
  "creative-production": Video,
  "graphic-design-and-branding": Palette,
  "influencer-marketing": Users,
  "shopify-and-website-development": ShoppingBag,
  "seo-and-digital-strategy": Search,
};

export default function ServicesSection({ onOpenContact }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-24 sm:py-28 bg-[#070709] text-white relative overflow-hidden border-y border-white/10"
    >
      {/* Ambient Agency Lighting & Subtle Grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[960px] h-[360px] bg-[radial-gradient(ellipse_at_top,rgba(251,142,0,0.14)_0%,transparent_72%)] blur-2xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[280px] bg-[radial-gradient(circle,rgba(251,142,0,0.08)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4.5rem_4.5rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Eyebrow Pill with Scroll Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-[#fb8e00] bg-white/[0.05] border border-white/10 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#fb8e00] animate-pulse" />
            WHAT WE DO · 7 CORE SERVICES
          </span>
        </motion.div>

        {/* Heading & Subtitle Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end justify-between mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="lg:col-span-8"
          >
            <h2 className="display-h2 text-white">
              <span className="font-light text-gray-300 block mb-1.5">
                Digital Marketing Services
              </span>
              <span className="font-extrabold gradient-heading-accent">
                That Pay for Themselves
              </span>
            </h2>
            <p className="mt-4 text-lead text-gray-400 max-w-2xl">
              Seven specialized growth capabilities engineered to work as one revenue machine — from first impression to repeat checkout.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
            className="lg:col-span-4 flex lg:justify-end items-center gap-3"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] shadow-lg shadow-[#fb8e00]/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>All 7 Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={() => onOpenContact("Free Audit")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-white/[0.06] text-white border border-white/15 hover:border-[#fb8e00] hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <ArrowUpRight className="w-3.5 h-3.5 text-[#fb8e00]" />
              <span>Free Audit</span>
            </button>
          </motion.div>
        </div>

        {/* 7 High-Contrast Dark Glassmorphic Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {SERVICES_DATA.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] || TrendingUp;
            const staggerDelay = (index % 3) * 0.1;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 45, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.55,
                  delay: staggerDelay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="relative p-8 rounded-3xl bg-white/[0.03] backdrop-blur-md border border-white/10 hover:border-[#fb8e00]/60 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-[#fb8e00]/10 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
              >
                {/* Animated Top Orange Hairline Accent */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#fb8e00] via-[#ffb03a] to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                {/* Large Subtle Watermark Number */}
                <span className="absolute top-5 right-6 text-4xl sm:text-5xl font-black text-white/[0.04] group-hover:text-[#fb8e00]/15 transition-colors select-none pointer-events-none">
                  {service.num}
                </span>

                <div>
                  {/* Top Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#fb8e00]/15 border border-[#fb8e00]/30 text-[#fb8e00] flex items-center justify-center group-hover:bg-[#fb8e00] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-gray-500 group-hover:text-[#fb8e00] tracking-wider transition-colors">
                      {service.tag}
                    </span>
                  </div>

                  {/* Service Title as H3 & Link */}
                  <Link href={`/services/${service.slug}`} className="block">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-[#fb8e00] transition-colors">
                      {service.num}. {service.title}
                    </h3>
                  </Link>

                  {/* Body Copy */}
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-normal mb-6">
                    {service.summary}
                  </p>

                  {/* Specific Deliverables / Capabilities Pills */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-8">
                    {service.pills.slice(0, 5).map((pill, pIdx) => (
                      <span
                        key={pIdx}
                        className="text-[10px] sm:text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white/[0.05] text-gray-300 border border-white/10 group-hover:border-[#fb8e00]/30 group-hover:text-white transition-colors"
                      >
                        {pill}
                      </span>
                    ))}
                    {service.pills.length > 5 && (
                      <span className="text-[10px] sm:text-[11px] font-semibold px-2 py-1 rounded-lg bg-[#fb8e00]/15 text-[#fb8e00]">
                        +{service.pills.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom CTA Link */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-200 group-hover:text-[#fb8e00] transition-colors"
                  >
                    <span>View Service Breakdown</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href={`/services/${service.slug}`}
                    aria-label={`Open details for ${service.title}`}
                    className="w-8 h-8 rounded-full bg-white/10 text-gray-300 group-hover:bg-[#fb8e00] group-hover:text-white flex items-center justify-center transition-all group-hover:scale-105"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Section Bottom Conversion Funnel Banner */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#fb8e00]/15 via-white/[0.04] to-white/[0.02] border border-[#fb8e00]/30 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#fb8e00]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>ZERO-OBLIGATION GROWTH DIAGNOSTIC</span>
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white">
              Not sure which service will unlock your next revenue milestone?
            </h4>
            <p className="text-xs sm:text-sm text-gray-400">
              We audit your ad account, store funnel, and competitors for free before pitching any package.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold bg-white/10 text-white hover:bg-white/15 border border-white/15 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore All 7 Services →</span>
            </Link>
            <button
              onClick={() => onOpenContact("Free Growth Audit")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] shadow-lg shadow-[#fb8e00]/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Get Your Free Audit →</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
