"use client";

import { motion } from "framer-motion";
import {
  ShoppingBag,
  Shirt,
  HeartPulse,
  Droplets,
  Building2,
  UtensilsCrossed,
  Stethoscope,
  Tag,
  ArrowUpRight,
} from "lucide-react";

interface IndustriesSectionProps {
  onOpenContact?: (industry?: string) => void;
}

const INDUSTRIES = [
  {
    name: "E-commerce & Retail",
    desc: "Direct-to-consumer store scaling, high AOV bundles, and automated customer retention funnels.",
    icon: ShoppingBag,
    iconColor: "text-[#fb8e00]",
    bgColor: "bg-orange-50",
    badge: "D2C Scaling",
  },
  {
    name: "Fashion & Apparel",
    desc: "Catalog ad architectures, seasonal collections launch, lookbooks, and fashion creator reels.",
    icon: Shirt,
    iconColor: "text-rose-500",
    bgColor: "bg-rose-50",
    badge: "Rapid Drops",
  },
  {
    name: "Health & Wellness",
    desc: "Supplement scaling, trust-building testimonials, repeat subscription models, and compliance ads.",
    icon: HeartPulse,
    iconColor: "text-emerald-500",
    bgColor: "bg-emerald-50",
    badge: "High ROAS",
  },
  {
    name: "Beauty & Personal Care",
    desc: "Organic skincare UGC reels, dermatologist reviews, before-and-after proof, and routine bundles.",
    icon: Droplets,
    iconColor: "text-zinc-800",
    bgColor: "bg-zinc-100",
    badge: "UGC Heavy",
  },
  {
    name: "Real Estate",
    desc: "High-net-worth investor lead generation, luxury video walkthroughs, and multi-city property showcases.",
    icon: Building2,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-50",
    badge: "High-Ticket Leads",
  },
  {
    name: "Food & Beverage",
    desc: "Cloud kitchen ordering funnels, mouthwatering food commercials, local radius ads, and franchise growth.",
    icon: UtensilsCrossed,
    iconColor: "text-amber-500",
    bgColor: "bg-amber-50",
    badge: "Hyperlocal Ads",
  },
  {
    name: "Healthcare",
    desc: "Clinics, specialty centers, patient inquiry workflows, and trustworthy medical professional branding.",
    icon: Stethoscope,
    iconColor: "text-teal-500",
    bgColor: "bg-teal-50",
    badge: "Patient Leads",
  },
  {
    name: "Lifestyle & Consumer Brands",
    desc: "Cultural positioning, omni-channel campaigns, retail shelf velocity, and memorable brand identity.",
    icon: Tag,
    iconColor: "text-[#fb8e00]",
    bgColor: "bg-orange-50",
    badge: "Brand Affinity",
  },
];

export default function IndustriesSection({ onOpenContact }: IndustriesSectionProps) {
  return (
    <section id="industries" className="py-24 bg-zinc-50/80 relative overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Eyebrow Pill with Scroll Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4"
        >
          <span className="inline-block px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-gray-600 bg-gray-100 border border-gray-200">
            INDUSTRIES WE KNOW
          </span>
        </motion.div>

        {/* H2 Heading & Subtitle with Scroll Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="max-w-3xl mb-14"
        >
          <h2 className="display-h2 text-gray-900">
            <span className="font-light text-gray-700 block mb-1.5">Marketing That Speaks Your</span>
            <span className="font-extrabold gradient-heading-accent">
              Industry&apos;s Language
            </span>
          </h2>
          <p className="mt-4 text-lead text-gray-600">
            A skincare buyer and a property buyer don&apos;t scroll, think or buy the same way. We build strategy around how your customers actually decide.
          </p>
        </motion.div>

        {/* 8 Industry Cards with Staggered Scroll Animations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {INDUSTRIES.map((ind, index) => {
            const Icon = ind.icon;
            const staggerDelay = (index % 4) * 0.08;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.55,
                  delay: staggerDelay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                onClick={() => onOpenContact && onOpenContact(ind.name)}
                className="group relative p-6 sm:p-7 rounded-3xl bg-white border border-gray-200/90 shadow-xs hover:border-[#fb8e00]/50 hover:shadow-2xl hover:shadow-[#fb8e00]/10 transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-11 h-11 rounded-2xl ${ind.bgColor} ${ind.iconColor} flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-gray-50 text-gray-600 border border-gray-100 group-hover:border-orange-200 group-hover:text-[#fb8e00] transition-colors">
                      {ind.badge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#fb8e00] transition-colors">
                    {ind.name}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed font-normal">
                    {ind.desc}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-400 group-hover:text-[#fb8e00] transition-colors">
                  <span>Explore playbooks</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
