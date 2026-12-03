"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  CLIENT_LOGOS,
  ClientLogoItem,
  getLogoSurfaceClasses,
} from "@/lib/client-logos-data";

function LogoStage({ client }: { client: ClientLogoItem }) {
  if (client.surface === "badge") {
    return (
      <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-xs ring-1 ring-black/5 group-hover:scale-105 transition-transform duration-300">
        <Image
          src={client.logo}
          alt={`${client.name} logo`}
          fill
          sizes="48px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full px-3.5 py-2.5 flex items-center justify-center">
      <div className="relative w-full h-full">
        <Image
          src={client.logo}
          alt={`${client.name} logo`}
          fill
          sizes="160px"
          className="object-contain transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
    </div>
  );
}

function LogoCard({ client }: { client: ClientLogoItem }) {
  const card = (
    <div className="group relative flex flex-col items-center shrink-0 w-44 sm:w-48">
      {/* Matched Native Logo Frame */}
      <div
        className={`relative w-full h-20 sm:h-24 rounded-2xl border overflow-hidden flex items-center justify-center shadow-xs group-hover:border-[#fb8e00]/60 group-hover:shadow-lg group-hover:shadow-[#fb8e00]/10 group-hover:-translate-y-1 transition-all duration-300 ${getLogoSurfaceClasses(
          client.surface
        )}`}
      >
        {/* Subtle Sheen Sweep on Hover */}
        <div className="pointer-events-none absolute inset-0 -translate-x-[150%] group-hover:translate-x-[160%] transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] z-10" />

        <LogoStage client={client} />

        {/* Subtle Link Indicator for Case Study Partners */}
        {client.caseStudySlug && (
          <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#fb8e00] text-white opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-200 flex items-center justify-center z-20">
            <ArrowUpRight className="w-3 h-3" />
          </span>
        )}
      </div>

      {/* Minimal Brand Label */}
      <span className="mt-2.5 text-[11px] font-semibold text-zinc-500 group-hover:text-[#010101] transition-colors tracking-tight">
        {client.name}
      </span>
    </div>
  );

  if (client.caseStudySlug) {
    return (
      <Link
        href={`/case-studies/${client.caseStudySlug}`}
        aria-label={`View ${client.name} case study`}
        className="shrink-0 focus:outline-none"
      >
        {card}
      </Link>
    );
  }

  return card;
}

export default function FlagshipPartnersSection() {
  return (
    <section
      id="trusted-by"
      className="py-14 sm:py-16 bg-gradient-to-b from-zinc-50/80 to-white relative overflow-hidden border-b border-zinc-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact, Clean Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-zinc-600 bg-white border border-zinc-200 shadow-2xs mb-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#fb8e00] animate-pulse" />
              <span>TRUSTED BY</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#010101] tracking-tight">
              Brands Scaling With{" "}
              <span className="gradient-heading-accent !pb-0">
                Brands Headquarter
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-zinc-500 max-w-md sm:text-right font-normal">
            Hover any logo to pause, or click a featured brand to view its growth case study.
          </p>
        </motion.div>
      </div>

      {/* Single Smooth Infinite Kinetic Logo Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full marquee-wrapper marquee-fade-mask"
      >
        <div className="overflow-hidden py-2">
          <div className="animate-logo-marquee-left gap-5 sm:gap-6 pr-5 sm:pr-6">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, idx) => (
              <LogoCard key={`${client.id}-${idx}`} client={client} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
