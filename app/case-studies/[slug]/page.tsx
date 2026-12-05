import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, Quote, Trophy, Layers, PhoneCall } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MotionReveal from "@/components/MotionReveal";
import { CASE_STUDIES_DATA, CaseStudyItem } from "@/lib/case-studies-data";
import { CLIENT_LOGOS, getLogoSurfaceClasses } from "@/lib/client-logos-data";

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return CASE_STUDIES_DATA.map((study) => ({
    slug: study.slug,
  }));
}

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const study = CASE_STUDIES_DATA.find((c) => c.slug === params.slug);
  if (!study) return { title: "Case Study Not Found | Brands Headquarter" };

  return {
    title: `${study.brand} Case Study | Brands Headquarter (BHQ)`,
    description: `${study.headline}. Learn how Brands Headquarter helped ${study.brand} scale online sales and performance.`,
    openGraph: {
      title: `${study.headline} | Brands Headquarter`,
      description: study.results,
      url: `https://brandsheadquarter.com/case-studies/${study.slug}`,
    },
  };
}

export default function SingleCaseStudyPage({ params }: CaseStudyPageProps) {
  const study = CASE_STUDIES_DATA.find((c) => c.slug === params.slug);
  if (!study) notFound();

  const brandLogo = CLIENT_LOGOS.find((c) => c.caseStudySlug === study.slug);
  const currentIndex = CASE_STUDIES_DATA.findIndex((c) => c.slug === params.slug);
  const nextStudy = CASE_STUDIES_DATA[(currentIndex + 1) % CASE_STUDIES_DATA.length];

  return (
    <div className="min-h-screen bg-white text-[#010101]">
      <Navbar />

      {/* Hero Header */}
      <section className="relative pt-36 pb-20 bg-[#010101] text-white overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(251,142,0,0.18)_0%,rgba(251,142,0,0.05)_50%,transparent_75%)] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-6">
            <Link
              href="/#case-studies"
              className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-[#fb8e00] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Case Studies</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 mb-5">
            {brandLogo && (
              <div
                className={`relative h-12 w-32 rounded-xl border overflow-hidden flex items-center justify-center p-2 shadow-md ${getLogoSurfaceClasses(
                  brandLogo.surface
                )}`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={brandLogo.logo}
                    alt={`${study.brand} logo`}
                    fill
                    sizes="128px"
                    className="object-contain"
                  />
                </div>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#fb8e00] bg-white/[0.05] border border-white/10">
                {study.brand}
              </span>
              <span className="text-gray-400 text-xs">•</span>
              <span className="text-gray-300 text-xs font-medium">
                {study.industry}
              </span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] mb-6">
            {study.headline}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-8">
            <span className="text-gray-500 font-semibold uppercase">Platforms:</span>
            {study.platforms.map((platform) => (
              <span
                key={platform}
                className="px-3 py-1 rounded-full bg-white/10 text-white font-medium border border-white/10"
              >
                {platform}
              </span>
            ))}
          </div>

          {/* Big Result Metric Box */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-orange-500/20 via-white/5 to-transparent border border-[#fb8e00]/30 max-w-2xl mb-8">
            <div className="flex items-center gap-2 text-[#fb8e00] text-xs font-bold uppercase tracking-wider mb-2">
              <Trophy className="w-4 h-4" />
              <span>KEY PERFORMANCE HIGHLIGHT</span>
            </div>
            <div className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-1">
              {study.highlightMetric}
            </div>
            <p className="text-xs sm:text-sm text-gray-300 font-medium">
              {study.metricLabel}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/923394115515?text=Hi%20Brands%20Headquarter%2C%20I%20saw%20your%20case%20study%20about%20"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] shadow-lg shadow-[#fb8e00]/25 transition-all"
            >
              <span>Want Results Like This? Book a Call</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="tel:+923394115515"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold bg-white/10 text-white hover:bg-white/15 border border-white/15 transition-all"
            >
              <PhoneCall className="w-4 h-4 text-[#fb8e00]" />
              <span>+92 339 4115515</span>
            </a>
          </div>
        </div>
      </section>

      {/* Case Study Body */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Result Highlights */}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 px-3.5 py-1 rounded-full border border-gray-200">
              AT A GLANCE
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#010101] mt-3 mb-6">
              Result Highlights
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {study.resultsHighlights.map((res, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-orange-50/60 border border-orange-100 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#fb8e00] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">
                    {res}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* About The Brand */}
          <div className="p-8 rounded-3xl bg-gray-50 border border-gray-200/80">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#fb8e00] mb-2">
              ABOUT THE PARTNER
            </h3>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
              {study.brand}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
              {study.aboutBrand}
            </p>
          </div>

          {/* The Challenge & Strategy Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-white border border-gray-200 shadow-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-100 mb-4 inline-block">
                THE CHALLENGE
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Roadblocks to Scale
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-normal">
                {study.challenge}
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-gray-200 shadow-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 mb-4 inline-block">
                OUR STRATEGY
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                The Growth Blueprint
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-normal">
                {study.strategy}
              </p>
            </div>
          </div>

          {/* What We Did */}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 px-3.5 py-1 rounded-full border border-gray-200">
              IMPLEMENTATION
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#010101] mt-3 mb-6">
              What We Delivered
            </h2>

            <div className="space-y-3">
              {study.whatWeDid.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-gray-50/70 border border-gray-200/70 hover:border-[#fb8e00]/40 transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-[#fb8e00] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-gray-800 font-medium leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Final Results */}
          <MotionReveal>
            <div className="p-8 sm:p-10 rounded-3xl bg-[#070709] text-white border border-white/10 relative overflow-hidden">
              <div className="absolute -right-16 -top-16 w-56 h-56 bg-[#fb8e00]/15 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#fb8e00] mb-2 block">
                  FINAL OUTCOME
                </span>
                <h2 className="text-2xl sm:text-3xl font-black mb-4">
                  The Results
                </h2>
                <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-normal">
                  {study.results}
                </p>
              </div>
            </div>
          </MotionReveal>

          {/* Client Quote */}
          {study.clientQuote && (
            <div className="p-8 sm:p-10 rounded-3xl bg-orange-50/70 border border-orange-200/80 relative">
              <Quote className="w-10 h-10 text-[#fb8e00]/30 mb-4" />
              <blockquote className="text-base sm:text-xl font-bold text-gray-900 leading-relaxed italic mb-6">
                &ldquo;{study.clientQuote.text}&rdquo;
              </blockquote>
              <div>
                <p className="text-sm font-black text-gray-900">
                  {study.clientQuote.author}
                </p>
                <p className="text-xs font-semibold text-[#fb8e00]">
                  {study.clientQuote.role}
                </p>
              </div>
            </div>
          )}

          {/* Services Delivered Tags */}
          <div className="pt-4">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-3">
              Services Delivered for {study.brand}:
            </span>
            <div className="flex flex-wrap gap-2">
              {study.servicesDelivered.map((serv) => (
                <span
                  key={serv}
                  className="px-4 py-1.5 rounded-full bg-gray-100 text-gray-800 text-xs font-semibold border border-gray-200"
                >
                  {serv}
                </span>
              ))}
            </div>
          </div>

          {/* Next Case Study Navigation */}
          <div className="pt-10 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs text-gray-500 font-medium block">
                Next Partner Story
              </span>
              <Link
                href={`/case-studies/${nextStudy.slug}`}
                className="text-lg sm:text-xl font-bold text-gray-900 hover:text-[#fb8e00] transition-colors inline-flex items-center gap-2"
              >
                <span>{nextStudy.brand} – {nextStudy.highlightMetric}</span>
                <ArrowRight className="w-4 h-4 text-[#fb8e00]" />
              </Link>
            </div>

            <a
              href="https://wa.me/923394115515?text=Hi%20Brands%20Headquarter%2C%20I%20would%20like%20to%20book%20a%20strategy%20call%20for%20my%20brand."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-[#010101] text-white hover:bg-[#fb8e00] transition-colors"
            >
              <span>Book a Free Strategy Call</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
