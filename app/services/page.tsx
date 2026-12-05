import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, CheckCircle2, PhoneCall, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MotionReveal from "@/components/MotionReveal";
import { SERVICES_DATA } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Core Marketing Services | Brands Headquarter (BHQ)",
  description:
    "Full-service performance marketing, social media management, creative production, branding, influencer marketing, Shopify development, and SEO based in Karachi, Pakistan.",
  openGraph: {
    title: "Core Marketing Services | Brands Headquarter",
    description:
      "Explore BHQ's 7 core marketing services designed to scale revenue and build high-converting brands.",
    url: "https://brandsheadquarter.com/services",
  },
};

const FUNNEL_STAGES = [
  {
    step: "01",
    title: "Free Ad & Store Audit",
    desc: "We diagnose wasted ad spend, conversion leaks, and creative bottlenecks before you spend a rupee.",
  },
  {
    step: "02",
    title: "Custom Growth Roadmap",
    desc: "You receive a channel-by-channel blueprint covering creative angles, media buying, and CRO.",
  },
  {
    step: "03",
    title: "Full-Funnel Execution",
    desc: "One unified squad launches your creative, ads, and store fixes with weekly ROAS reporting.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-[#010101]">
      <Navbar />

      {/* Dark Hero Header */}
      <section className="relative pt-36 pb-20 bg-[#010101] text-white overflow-hidden text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[380px] bg-[radial-gradient(ellipse_at_center,rgba(251,142,0,0.2)_0%,rgba(251,142,0,0.05)_50%,transparent_75%)] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <MotionReveal y={16}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#fb8e00] bg-white/[0.05] border border-white/10 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#fb8e00] animate-pulse" />
              <span>WHAT WE DO · 7 CORE SERVICES</span>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] mb-6">
              Everything Your Brand Needs to{" "}
              <span className="text-[#fb8e00]">Scale Profitably</span>
            </h1>
          </MotionReveal>

          <MotionReveal delay={0.16}>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
              From your first ad to your full brand identity, we handle every part of your marketing. Pick one service or let us run your entire growth engine under one roof.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.24}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://wa.me/923394115515?text=Hi%20Brands%20Headquarter%2C%20I%20would%20like%20to%20discuss%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] shadow-lg shadow-[#fb8e00]/25 hover:scale-[1.02] transition-all"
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
          </MotionReveal>
        </div>
      </section>

      {/* Services List Grid (Light Contrast) */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES_DATA.map((service, index) => (
              <MotionReveal key={service.slug} delay={(index % 2) * 0.08}>
                <div className="h-full p-8 sm:p-9 rounded-3xl bg-gray-50/70 border border-gray-200/90 hover:border-[#fb8e00]/50 hover:bg-white hover:shadow-2xl hover:shadow-[#fb8e00]/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold text-[#fb8e00] tracking-widest uppercase">
                        {service.tag}
                      </span>
                      <span className="text-[11px] font-semibold text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
                        Core Service
                      </span>
                    </div>

                    <Link href={`/services/${service.slug}`}>
                      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-[#fb8e00] transition-colors mb-3">
                        {service.title}
                      </h2>
                    </Link>

                    <p className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed mb-6">
                      {service.summary}
                    </p>

                    <div className="space-y-2 mb-8">
                      {service.included.slice(0, 4).map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#fb8e00] shrink-0" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200/80 flex items-center justify-between">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#fb8e00] hover:text-[#e07d00] transition-colors"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <a
                      href="https://wa.me/923394115515"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-gray-400 hover:text-gray-800 font-medium"
                    >
                      Direct Inquiry →
                    </a>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Contrasting 3-Step Sales Funnel Strip */}
      <section className="py-20 bg-[#070709] text-white border-t border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] bg-[radial-gradient(ellipse_at_top,rgba(251,142,0,0.14)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <MotionReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-[#fb8e00] bg-white/[0.05] border border-white/10 mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>HOW WE ONBOARD YOUR BRAND</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Your 3-Step Path to Predictable Scale
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {FUNNEL_STAGES.map((stage, i) => (
              <MotionReveal key={stage.step} delay={i * 0.1}>
                <div className="p-7 rounded-3xl bg-white/[0.04] border border-white/10 hover:border-[#fb8e00]/50 transition-colors h-full">
                  <span className="text-3xl font-black text-[#fb8e00] block mb-3">
                    {stage.step}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {stage.desc}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal className="text-center">
            <a
              href="https://wa.me/923394115515?text=Hi%20Brands%20Headquarter%2C%20I%20want%20to%20claim%20my%20Free%20Growth%20Audit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] shadow-lg shadow-[#fb8e00]/30 hover:scale-[1.02] transition-all"
            >
              <span>Claim Your Free Growth Audit</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </MotionReveal>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
