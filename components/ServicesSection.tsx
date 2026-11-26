"use client";

import Link from "next/link";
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
    <section id="services" className="py-24 bg-gray-50/50 relative overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Eyebrow Pill */}
        <div className="mb-4">
          <span className="inline-block px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-gray-600 bg-white border border-gray-200 shadow-xs">
            WHAT WE DO · 7 CORE SERVICES
          </span>
        </div>

        {/* Heading & Subtitle Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end justify-between mb-14">
          <div className="lg:col-span-8">
            <h2 className="display-h2 text-gray-900">
              <span className="font-light text-gray-700 block mb-1.5">Digital Marketing Services</span>
              <span className="font-extrabold gradient-heading-accent">
                That Pay for Themselves
              </span>
            </h2>
            <p className="mt-4 text-lead text-gray-600 max-w-2xl">
              Seven specialized services. One mission: Turn customer attention into measurable, recurring revenue for your brand.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end items-center gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#010101] text-white hover:bg-zinc-800 shadow-xs hover:shadow-md transition-all duration-300"
            >
              <span>All 7 Services</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#fb8e00]" />
            </Link>
            <button
              onClick={() => onOpenContact("Free Audit")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-white text-gray-900 border border-gray-200 hover:border-[#fb8e00] hover:text-[#fb8e00] shadow-xs hover:shadow-md transition-all duration-300"
            >
              <ArrowUpRight className="w-3.5 h-3.5 text-[#fb8e00]" />
              <span>Free Audit</span>
            </button>
          </div>
        </div>

        {/* 7 Clean High-Converting Service Cards (Responsive Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {SERVICES_DATA.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || TrendingUp;
            return (
              <div
                key={service.id}
                className="relative p-8 rounded-3xl bg-white border border-gray-200/90 shadow-xs hover:border-[#fb8e00]/50 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Large Subtle Watermark Number */}
                <span className="absolute top-5 right-6 text-4xl sm:text-5xl font-black text-gray-100/80 group-hover:text-gray-200/90 transition-colors select-none pointer-events-none">
                  {service.num}
                </span>

                <div>
                  {/* Top Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#fb8e00] flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-gray-400 tracking-wider">
                      {service.tag}
                    </span>
                  </div>

                  {/* Service Title as H3 & Link */}
                  <Link href={`/services/${service.slug}`} className="block">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 tracking-tight group-hover:text-[#fb8e00] transition-colors">
                      {service.num}. {service.title}
                    </h3>
                  </Link>

                  {/* Body Copy */}
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal mb-6">
                    {service.summary}
                  </p>

                  {/* Specific Deliverables / Capabilities Pills */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-8">
                    {service.pills.slice(0, 5).map((pill, pIdx) => (
                      <span
                        key={pIdx}
                        className="text-[10px] sm:text-[11px] font-medium px-2.5 py-1 rounded-lg bg-gray-100/80 text-gray-700 border border-gray-200/60"
                      >
                        {pill}
                      </span>
                    ))}
                    {service.pills.length > 5 && (
                      <span className="text-[10px] sm:text-[11px] font-medium px-2 py-1 rounded-lg bg-orange-50 text-[#fb8e00]">
                        +{service.pills.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom CTA Link */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-900 group-hover:text-[#fb8e00] transition-colors"
                  >
                    <span>View Service Breakdown →</span>
                  </Link>
                  <Link
                    href={`/services/${service.slug}`}
                    aria-label={`Open details for ${service.title}`}
                    className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 group-hover:bg-[#fb8e00] group-hover:text-white flex items-center justify-center transition-colors shadow-xs"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Bottom Banner CTA */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white border border-gray-200/90 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-lg sm:text-xl font-bold text-gray-900">
              Not sure which service is right for your growth stage?
            </h4>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              We audit your ad account, store funnel, and competitors for free before pitching any package.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/services"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold bg-zinc-100 text-gray-900 hover:bg-zinc-200 transition-all"
            >
              <span>Explore All 7 Services →</span>
            </Link>
            <button
              onClick={() => onOpenContact("Free Growth Audit")}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-[#fb8e00] text-white hover:bg-[#e07d00] shadow-md shadow-[#fb8e00]/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Get a Free Audit →</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
