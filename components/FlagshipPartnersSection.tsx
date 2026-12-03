"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  CLIENT_LOGOS,
  PARTNER_CATEGORIES,
  PartnerCategory,
  ClientLogoItem,
  getLogoSurfaceClasses,
} from "@/lib/client-logos-data";

interface FlagshipPartnersSectionProps {
  onOpenContact?: (service?: string) => void;
}

const ROW_ONE_LOGOS = CLIENT_LOGOS;
const ROW_TWO_LOGOS = [
  ...CLIENT_LOGOS.slice(5),
  ...CLIENT_LOGOS.slice(0, 5),
];

function LogoVisual({
  client,
  compact = false,
}: {
  client: ClientLogoItem;
  compact?: boolean;
}) {
  if (client.surface === "badge") {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${
          compact
            ? "w-10 h-10 rounded-lg shadow-xs"
            : "w-20 h-20 sm:w-24 sm:h-24 rounded-2xl shadow-md ring-1 ring-black/5 group-hover:scale-105 transition-transform duration-500"
        }`}
      >
        <Image
          src={client.logo}
          alt={`${client.name} logo`}
          fill
          sizes={compact ? "40px" : "96px"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center ${
        compact ? "p-1.5" : client.paddingClass || "p-3.5"
      }`}
    >
      <div className="relative w-full h-full">
        <Image
          src={client.logo}
          alt={`${client.name} logo`}
          fill
          sizes={compact ? "88px" : "(max-width: 640px) 180px, 240px"}
          className="object-contain transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
    </div>
  );
}

function MarqueeTile({ client }: { client: ClientLogoItem }) {
  const inner = (
    <div className="group inline-flex items-center gap-3.5 pl-2.5 pr-4 py-2 rounded-2xl bg-white border border-zinc-200/90 hover:border-[#fb8e00]/60 shadow-xs hover:shadow-lg hover:shadow-[#fb8e00]/10 transition-all duration-300 hover:-translate-y-0.5 shrink-0">
      {/* Background-Matched Mini Logo Frame */}
      <div
        className={`w-20 h-12 rounded-xl border flex items-center justify-center overflow-hidden shrink-0 ${getLogoSurfaceClasses(
          client.surface
        )}`}
      >
        <LogoVisual client={client} compact />
      </div>

      {/* Brand Label & Stat */}
      <div className="text-left pr-1">
        <div className="flex items-center gap-1.5">
          <span className="text-xs sm:text-sm font-bold text-[#010101] group-hover:text-[#fb8e00] transition-colors whitespace-nowrap">
            {client.name}
          </span>
          {client.caseStudySlug && (
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#fb8e00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          )}
        </div>
        <span className="text-[11px] font-medium text-zinc-500 block whitespace-nowrap">
          {client.metric ? (
            <span className="text-[#fb8e00] font-semibold">{client.metric}</span>
          ) : (
            client.tagline
          )}
        </span>
      </div>
    </div>
  );

  if (client.caseStudySlug) {
    return (
      <Link
        href={`/case-studies/${client.caseStudySlug}`}
        aria-label={`View ${client.name} case study`}
        className="shrink-0"
      >
        {inner}
      </Link>
    );
  }

  return inner;
}

export default function FlagshipPartnersSection({
  onOpenContact,
}: FlagshipPartnersSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PartnerCategory>("All");

  const filteredLogos =
    activeCategory === "All"
      ? CLIENT_LOGOS
      : CLIENT_LOGOS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="trusted-by"
      className="py-20 sm:py-24 bg-gradient-to-b from-zinc-50 via-white to-white relative overflow-hidden border-b border-zinc-100"
    >
      {/* Subtle Ambient Warm Orange Top Highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[280px] bg-[radial-gradient(ellipse_at_top,rgba(251,142,0,0.08)_0%,transparent_72%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-zinc-700 bg-white border border-zinc-200 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#fb8e00] animate-pulse" />
              <span>TRUSTED BY AMBITIOUS BRANDS</span>
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="display-h2 text-[#010101]"
          >
            <span className="font-light text-zinc-700 block mb-1">
              Pakistan&apos;s Fastest-Growing Brands
            </span>
            <span className="font-extrabold gradient-heading-accent">
              Already Trust Us
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 text-lead text-zinc-600 max-w-2xl mx-auto"
          >
            From high-velocity D2C e-commerce brands to fine jewellery, wellness, and real estate — meet the partners scaling revenue with Brands Headquarter.
          </motion.p>
        </div>
      </div>

      {/* ============================================================ */}
      {/* LAYER 1: DUAL-TRACK KINETIC INFINITE LOGO MARQUEE            */}
      {/* ============================================================ */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full mb-16 sm:mb-20 marquee-wrapper marquee-fade-mask"
      >
        {/* Track 1: Gliding Left */}
        <div className="overflow-hidden py-2">
          <div className="animate-logo-marquee-left gap-4 pr-4">
            {[...ROW_ONE_LOGOS, ...ROW_ONE_LOGOS].map((client, idx) => (
              <MarqueeTile key={`r1-${client.id}-${idx}`} client={client} />
            ))}
          </div>
        </div>

        {/* Track 2: Gliding Right */}
        <div className="overflow-hidden py-2 mt-2">
          <div className="animate-logo-marquee-right gap-4 pr-4">
            {[...ROW_TWO_LOGOS, ...ROW_TWO_LOGOS].map((client, idx) => (
              <MarqueeTile key={`r2-${client.id}-${idx}`} client={client} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* ============================================================ */}
      {/* LAYER 2: INTERACTIVE FILTERABLE BRAND PORTFOLIO WALL         */}
      {/* ============================================================ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Spring-Animated Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full bg-zinc-100/90 border border-zinc-200/80 shadow-inner">
            {PARTNER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? CLIENT_LOGOS.length
                  : CLIENT_LOGOS.filter((c) => c.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 rounded-full text-xs font-bold transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-zinc-600 hover:text-[#010101]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activePartnerCategoryPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#010101] shadow-md"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{category === "All" ? "All Partners" : category}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? "bg-[#fb8e00] text-white"
                          : "bg-zinc-200/80 text-zinc-600"
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Animated Responsive Partner Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredLogos.map((client, index) => {
              const cardContent = (
                <motion.div
                  layout
                  key={client.id}
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.04, 0.28),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="group relative rounded-3xl bg-white border border-zinc-200/90 hover:border-[#fb8e00]/60 shadow-xs hover:shadow-2xl hover:shadow-[#fb8e00]/10 transition-all duration-300 overflow-hidden flex flex-col justify-between h-full"
                >
                  {/* Animated Top Orange Hairline Accent on Hover */}
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#fb8e00] via-[#ffb03a] to-[#e07d00] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />

                  {/* Matched Native Logo Stage */}
                  <div className="p-3.5 pb-0">
                    <div
                      className={`relative h-28 sm:h-32 w-full rounded-2xl border overflow-hidden flex items-center justify-center ${getLogoSurfaceClasses(
                        client.surface
                      )}`}
                    >
                      {/* Diagonal Ambient Sheen Sweep on Hover */}
                      <div className="pointer-events-none absolute inset-0 -translate-x-[150%] group-hover:translate-x-[160%] transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] z-10" />

                      <LogoVisual client={client} />

                      {/* Optional Result Metric Pill in Corner */}
                      {client.metric && (
                        <span className="absolute top-2.5 right-2.5 z-10 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#fb8e00] text-white shadow-sm">
                          {client.metric}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Footer Info */}
                  <div className="p-4 sm:p-5 flex flex-col justify-between flex-grow">
                    <div>
                      <h3 className="text-base font-bold text-[#010101] group-hover:text-[#fb8e00] transition-colors tracking-tight">
                        {client.name}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5 font-medium">
                        {client.tagline}
                      </p>
                    </div>

                    <div className="pt-3.5 mt-4 border-t border-zinc-100 flex items-center justify-between text-[11px] font-bold">
                      {client.caseStudySlug ? (
                        <>
                          <span className="text-[#fb8e00] group-hover:underline">
                            Read Case Study
                          </span>
                          <span className="w-6 h-6 rounded-full bg-orange-50 text-[#fb8e00] group-hover:bg-[#fb8e00] group-hover:text-white flex items-center justify-center transition-colors">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="text-zinc-500 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#fb8e00]" />
                            <span>Active Growth Partner</span>
                          </span>
                          <span className="text-[10px] uppercase tracking-wider text-zinc-400">
                            {client.category}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              );

              if (client.caseStudySlug) {
                return (
                  <Link
                    key={client.id}
                    href={`/case-studies/${client.caseStudySlug}`}
                    className="block h-full focus:outline-none"
                  >
                    {cardContent}
                  </Link>
                );
              }

              return (
                <div key={client.id} className="h-full">
                  {cardContent}
                </div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Sleek Agency Callout Strip */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="mt-12 p-5 sm:p-6 rounded-3xl bg-[#010101] text-white border border-white/10 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 relative overflow-hidden"
        >
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#fb8e00]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="text-center sm:text-left relative z-10">
            <p className="text-sm sm:text-base font-bold text-white">
              Ready to become our next featured growth story?
            </p>
            <p className="text-xs text-zinc-400 mt-0.5">
              Join leading D2C, retail, jewellery, and enterprise brands scaling with BHQ across Pakistan.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 relative z-10 shrink-0">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold bg-white/10 text-white hover:bg-white/15 border border-white/10 transition-all"
            >
              <span>View Case Studies</span>
            </Link>
            {onOpenContact && (
              <button
                type="button"
                onClick={() => onOpenContact("Partner With BHQ")}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] shadow-md shadow-[#fb8e00]/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Scale Your Brand</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
