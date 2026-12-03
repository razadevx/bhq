"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, CheckCircle2, X } from "lucide-react";
import { CASE_STUDIES_DATA, CaseStudyItem } from "@/lib/case-studies-data";
import { CLIENT_LOGOS, getLogoSurfaceClasses } from "@/lib/client-logos-data";

interface CaseStudiesProps {
  onOpenContact: (brandCase?: string) => void;
}

export default function CaseStudiesSection({ onOpenContact }: CaseStudiesProps) {
  const [selectedCase, setSelectedCase] = useState<CaseStudyItem | null>(null);

  return (
    <section id="case-studies" className="py-24 bg-white relative overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Scroll Entrance */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-4">
              <span className="inline-block px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-gray-600 bg-gray-100 border border-gray-200">
                PROVEN RESULTS · 7 SUCCESS STORIES
              </span>
            </div>
            <h2 className="display-h2 text-gray-900">
              <span className="font-light text-gray-700 block mb-1.5">Real Brands. Real Ad Spend.</span>
              <span className="font-extrabold gradient-heading-accent">
                Real Numbers.
              </span>
            </h2>
            <p className="mt-3 text-lead text-gray-600 max-w-2xl">
              We don&apos;t share vanity metrics. Here is what happens when strategy, creative, and performance marketing execute together.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="flex items-center gap-3"
          >
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#010101] text-white hover:bg-zinc-800 shadow-xs hover:shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>All 7 Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#fb8e00]" />
            </Link>
          </motion.div>
        </div>

        {/* Case Studies Grid (Show all 7 case studies with Staggered Scroll Animations) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CASE_STUDIES_DATA.map((study, index) => {
            const staggerDelay = (index % 4) * 0.08;
            const brandLogo = CLIENT_LOGOS.find((c) => c.caseStudySlug === study.slug);

            return (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.55,
                  delay: staggerDelay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group rounded-3xl bg-white border border-gray-200/90 hover:border-[#fb8e00]/60 p-7 flex flex-col justify-between hover:shadow-2xl hover:shadow-[#fb8e00]/10 transition-all duration-300 relative overflow-hidden"
              >
                <div>
                  {/* Brand Logo Header + Result Highlight */}
                  {brandLogo && (
                    <div className="mb-5 flex items-center justify-between gap-2">
                      <div
                        className={`relative h-11 w-28 rounded-xl border overflow-hidden flex items-center justify-center p-1.5 shadow-2xs ${getLogoSurfaceClasses(
                          brandLogo.surface
                        )}`}
                      >
                        <div className="relative w-full h-full">
                          <Image
                            src={brandLogo.logo}
                            alt={`${study.brand} logo`}
                            fill
                            sizes="112px"
                            className="object-contain"
                          />
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 group-hover:bg-orange-50 group-hover:text-[#fb8e00] transition-colors truncate max-w-[130px]">
                        {study.industry}
                      </span>
                    </div>
                  )}

                  {/* Result Highlight First */}
                  <div className="mb-4">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#fb8e00] tracking-tight block">
                      {study.highlightMetric}
                    </span>
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mt-0.5">
                      {study.metricLabel}
                    </span>
                  </div>

                  {!brandLogo && (
                    <div className="mb-4">
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 group-hover:bg-orange-50 group-hover:text-[#fb8e00] transition-colors">
                        {study.industry}
                      </span>
                    </div>
                  )}

                  {/* Brand Name as H3 */}
                  <Link href={`/case-studies/${study.slug}`} className="block">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-[#fb8e00] transition-colors mb-2">
                      {study.brand}
                    </h3>
                  </Link>

                  <p className="text-xs font-semibold text-gray-500 mb-3">
                    What we did: <span className="text-gray-800">{study.service}</span>
                  </p>

                  <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed font-normal mb-6">
                    {study.aboutBrand}
                  </p>
                </div>

                {/* Card Footer with Quick Modal or Full Page navigation */}
                <div className="pt-5 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#fb8e00]">
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="hover:underline flex items-center gap-1 group/link"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedCase(study)}
                    className="w-7 h-7 rounded-full bg-orange-50 group-hover:bg-[#fb8e00] group-hover:text-white flex items-center justify-center transition-colors"
                    aria-label={`Preview ${study.brand} case study`}
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Row with Scroll Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="mt-14 p-6 sm:p-8 rounded-3xl bg-zinc-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
        >
          <div>
            <h4 className="text-lg sm:text-xl font-bold text-white">
              Want results like these for your brand?
            </h4>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Let&apos;s review your current marketing and show you where your biggest revenue opportunities are.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/case-studies"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold bg-white/[0.08] text-white hover:bg-white/15 transition-all"
            >
              <span>All 7 Case Studies</span>
            </Link>
            <button
              onClick={() => onOpenContact("Case Studies Consultation")}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] shadow-md shadow-[#fb8e00]/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Book Strategy Call →</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Case Study Quick Preview Modal */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-9 shadow-2xl max-h-[90vh] overflow-y-auto border border-gray-100">
            {/* Close Button */}
            <button
              onClick={() => setSelectedCase(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-orange-50 text-[#fb8e00] uppercase tracking-wider">
                {selectedCase.industry}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3 mb-1">
                {selectedCase.brand}
              </h3>
              <p className="text-sm font-medium text-gray-500">
                {selectedCase.service}
              </p>
            </div>

            {/* Big Stat Callout */}
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 mb-6 flex items-center justify-between">
              <div>
                <span className="text-xs text-gray-500 font-semibold block uppercase">
                  {selectedCase.metricLabel}
                </span>
                <span className="text-3xl font-extrabold text-[#fb8e00]">
                  {selectedCase.highlightMetric}
                </span>
              </div>
              <Link
                href={`/case-studies/${selectedCase.slug}`}
                className="text-xs font-bold text-gray-900 hover:text-[#fb8e00] flex items-center gap-1"
              >
                <span>Full Page View</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Challenge -> Strategy -> Results Breakdown */}
            <div className="space-y-5 text-sm text-gray-700 leading-relaxed mb-6">
              <div>
                <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-1 text-red-600">
                  The Challenge
                </h4>
                <p className="text-xs sm:text-sm text-gray-600">{selectedCase.challenge}</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-1 text-[#fb8e00]">
                  The Strategy &amp; Execution
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 mb-2">{selectedCase.strategy}</p>
                <ul className="space-y-1 text-xs text-gray-600 list-disc list-inside">
                  {selectedCase.whatWeDid.map((action, aIdx) => (
                    <li key={aIdx}>{action}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-2 text-emerald-600">
                  Key Results &amp; Impact
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 mb-2">{selectedCase.results}</p>
                <ul className="space-y-2">
                  {selectedCase.resultsHighlights.map((res, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/case-studies/${selectedCase.slug}`}
                className="text-xs font-bold text-gray-900 hover:text-[#fb8e00]"
              >
                Go to Dedicated Page →
              </Link>
              <button
                onClick={() => {
                  const brand = selectedCase.brand;
                  setSelectedCase(null);
                  onOpenContact(`Case Study: ${brand}`);
                }}
                className="px-6 py-2.5 rounded-full text-xs font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] shadow-md shadow-[#fb8e00]/25 transition-all"
              >
                Scale Your Brand Like This →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
