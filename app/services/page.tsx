import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, CheckCircle2, PhoneCall } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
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

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-[#010101]">
      <Navbar />

      {/* Hero Header */}
      <section className="relative pt-36 pb-20 bg-[#010101] text-white overflow-hidden text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(251,142,0,0.18)_0%,rgba(251,142,0,0.05)_50%,transparent_75%)] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#fb8e00] bg-white/[0.05] border border-white/10 mb-4">
            <span>WHAT WE DO</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] mb-6">
            Everything Your Brand Needs to Grow
          </h1>

          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
            From your first ad to your full brand identity, we handle every part of your marketing. Pick one service or let us run it all under one roof.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/923394115515?text=Hi%20Brands%20Headquarter%2C%20I%20would%20like%20to%20discuss%20services"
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

      {/* Services List Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.slug}
                className="p-8 sm:p-9 rounded-3xl bg-gray-50/70 border border-gray-200/90 hover:border-[#fb8e00]/50 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-[#fb8e00] tracking-widest uppercase">
                      {service.tag}
                    </span>
                    <span className="text-[11px] font-semibold text-gray-400 bg-white px-2.5 py-1 rounded-full border border-gray-200">
                      Core Service
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-[#fb8e00] transition-colors mb-3">
                    {service.title}
                  </h2>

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
                    className="text-xs text-gray-400 hover:text-gray-700 font-medium"
                  >
                    Direct Inquiry →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
