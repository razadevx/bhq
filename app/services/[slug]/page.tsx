import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Target, PhoneCall } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MotionReveal from "@/components/MotionReveal";
import { SERVICES_DATA, ServiceItem } from "@/lib/services-data";

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = SERVICES_DATA.find((s) => s.slug === params.slug);
  if (!service) return { title: "Service Not Found | Brands Headquarter" };

  return {
    title: `${service.title} | Brands Headquarter (BHQ)`,
    description: service.summary,
    openGraph: {
      title: `${service.title} | Brands Headquarter`,
      description: service.summary,
      url: `https://brandsheadquarter.com/services/${service.slug}`,
    },
  };
}

export default function SingleServicePage({ params }: ServicePageProps) {
  const service = SERVICES_DATA.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const currentIndex = SERVICES_DATA.findIndex((s) => s.slug === params.slug);
  const nextService = SERVICES_DATA[(currentIndex + 1) % SERVICES_DATA.length];

  return (
    <div className="min-h-screen bg-white text-[#010101]">
      <Navbar />

      {/* Hero Header */}
      <section className="relative pt-36 pb-20 bg-[#010101] text-white overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(251,142,0,0.18)_0%,rgba(251,142,0,0.05)_50%,transparent_75%)] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-6">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-[#fb8e00] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Services</span>
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#fb8e00] bg-white/[0.05] border border-white/10 mb-4">
            <span>{service.tag}</span>
            <span>•</span>
            <span>CORE SERVICE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] mb-6">
            {service.title}
          </h1>

          <p className="text-base sm:text-xl text-gray-300 font-medium leading-relaxed max-w-3xl mb-8">
            {service.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/923394115515?text=Hi%20Brands%20Headquarter%2C%20I%20am%20interested%20in%20"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] shadow-lg shadow-[#fb8e00]/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{service.ctaText}</span>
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

      {/* Main Content Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Overview Narrative */}
          <MotionReveal className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-black text-[#010101] mb-4">
              Overview
            </h2>
            <p className="text-base sm:text-lg">{service.body}</p>
          </MotionReveal>

          {/* What's Included */}
          <MotionReveal delay={0.05}>
            <div className="mb-8">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 px-3.5 py-1 rounded-full border border-gray-200">
                DELIVERABLES
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#010101] mt-3">
                What&apos;s Included
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.included.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 p-5 rounded-2xl bg-gray-50/80 border border-gray-200/80 hover:border-[#fb8e00]/40 hover:bg-white hover:shadow-md transition-all"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#fb8e00] shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-gray-800 leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </MotionReveal>

          {/* Problems It Solves */}
          <MotionReveal>
            <div className="p-8 sm:p-10 rounded-3xl bg-[#070709] text-white relative overflow-hidden border border-white/10">
              <div className="absolute -right-16 -top-16 w-56 h-56 bg-[#fb8e00]/15 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-[#fb8e00] mb-3">
                  <AlertCircle className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    PAIN POINTS RESOLVED
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-4">
                  Common Roadblocks We Eliminate
                </h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-3xl">
                  {service.problems}
                </p>
              </div>
            </div>
          </MotionReveal>

          {/* How We Do It */}
          <MotionReveal>
            <div className="mb-8">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 px-3.5 py-1 rounded-full border border-gray-200">
                EXECUTION ROADMAP
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#010101] mt-3">
                How We Deliver Results
              </h2>
            </div>

            <div className="space-y-4">
              {service.howWeDoIt.map((step) => (
                <div
                  key={step.step}
                  className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-6 rounded-2xl bg-white border border-gray-200/90 shadow-xs hover:border-[#fb8e00]/50 hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#fb8e00] font-black text-lg flex items-center justify-center shrink-0 border border-orange-100">
                    {step.step}
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
                      {step.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </MotionReveal>

          {/* What You Get Box */}
          <MotionReveal>
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-orange-50 via-white to-orange-50/40 border border-orange-200/70">
              <div className="flex items-center gap-2 text-[#fb8e00] mb-3">
                <Target className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  MEASURABLE OUTCOME
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#010101] mb-3">
                What You Get
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium">
                {service.whatYouGet}
              </p>
            </div>
          </MotionReveal>

          {/* Next Service Teaser & CTA */}
          <div className="pt-10 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs text-gray-500 font-medium block">
                Next Core Service
              </span>
              <Link
                href={`/services/${nextService.slug}`}
                className="text-lg sm:text-xl font-bold text-gray-900 hover:text-[#fb8e00] transition-colors inline-flex items-center gap-2"
              >
                <span>{nextService.title}</span>
                <ArrowRight className="w-4 h-4 text-[#fb8e00]" />
              </Link>
            </div>

            <a
              href="https://wa.me/923394115515?text=Hi%20Brands%20Headquarter%2C%20I%20would%20like%20to%20discuss%20"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-[#010101] text-white hover:bg-[#fb8e00] transition-colors"
            >
              <span>Book Strategy Call</span>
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
