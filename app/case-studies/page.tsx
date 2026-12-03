import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, Trophy, PhoneCall } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { CASE_STUDIES_DATA } from "@/lib/case-studies-data";
import { CLIENT_LOGOS, getLogoSurfaceClasses } from "@/lib/client-logos-data";

export const metadata: Metadata = {
  title: "Client Case Studies & Results | Brands Headquarter (BHQ)",
  description:
    "Real numbers from brands scaled by Brands Headquarter across fashion, kids wear, health & wellness, fitness, and jewellery.",
  openGraph: {
    title: "Client Results & Case Studies | Brands Headquarter",
    description:
      "Explore how BHQ drove PKR 3 Crore+ for Talbeena Wears, 4.1x ROAS for Atomic Muscles, and PKR 1 Crore in one month for Ashraf Naturals.",
    url: "https://brandsheadquarter.com/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-white text-[#010101]">
      <Navbar />

      {/* Hero Header */}
      <section className="relative pt-36 pb-20 bg-[#010101] text-white overflow-hidden text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(251,142,0,0.18)_0%,rgba(251,142,0,0.05)_50%,transparent_75%)] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#fb8e00] bg-white/[0.05] border border-white/10 mb-4">
            <span>RESULTS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] mb-6">
            Real Brands. Real Numbers.
          </h1>

          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
            We don&apos;t just talk about growth. Here&apos;s what we&apos;ve delivered for the brands we work with across Pakistan.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/923394115515?text=Hi%20Brands%20Headquarter%2C%20I%20would%20like%20to%20discuss%20results%20for%20my%20brand"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] shadow-lg shadow-[#fb8e00]/25 transition-all"
            >
              <span>Book a Free Strategy Call</span>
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

      {/* Case Studies Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CASE_STUDIES_DATA.map((study) => {
              const brandLogo = CLIENT_LOGOS.find((c) => c.caseStudySlug === study.slug);
              return (
              <div
                key={study.slug}
                className="p-8 sm:p-9 rounded-3xl bg-gray-50/70 border border-gray-200/90 hover:border-[#fb8e00]/50 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    {brandLogo ? (
                      <div
                        className={`relative h-12 w-32 rounded-xl border overflow-hidden flex items-center justify-center p-2 shadow-2xs ${getLogoSurfaceClasses(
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
                    ) : (
                      <span className="text-xs text-gray-500 font-medium">
                        {study.brand}
                      </span>
                    )}
                    <span className="text-xs font-bold text-[#fb8e00] tracking-wide uppercase">
                      {study.industry}
                    </span>
                  </div>

                  <div className="mb-4">
                    <span className="text-3xl sm:text-4xl font-black text-[#fb8e00] tracking-tight block">
                      {study.highlightMetric}
                    </span>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mt-0.5">
                      {study.metricLabel}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-[#fb8e00] transition-colors mb-3">
                    {study.headline}
                  </h2>

                  <p className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed mb-6">
                    {study.resultsHighlights[0]}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {study.platforms.map((plat) => (
                      <span
                        key={plat}
                        className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-gray-700 border border-gray-200"
                      >
                        {plat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200/80 flex items-center justify-between">
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#fb8e00] hover:text-[#e07d00] transition-colors"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <a
                    href="https://wa.me/923394115515"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-gray-400 hover:text-gray-700 font-medium"
                  >
                    Discuss Results →
                  </a>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
