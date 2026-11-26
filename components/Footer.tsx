"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Instagram,
  Facebook,
  Linkedin,
  Mail,
  Phone,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#010101] text-gray-300 pt-20 pb-12 border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 pb-16 border-b border-white/10">
          {/* Column 1: Brand Info & Socials */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center group">
              <Image
                src="/images/brands-headquarter-logo.png"
                alt="Brands Headquarter"
                width={180}
                height={82}
                className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </Link>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
              Pakistan&apos;s full-service digital marketing agency. We plan the strategy, create the content, run the ads, and engineer sustainable revenue growth.
            </p>

            {/* Official Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/brandsheadquarter?cnvx=OWl1b3lwMmkxbGVm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brands Headquarter Instagram"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#fb8e00] text-gray-300 hover:text-white flex items-center justify-center transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/share/16Rdm9bqDfv/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brands Headquarter Facebook"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#fb8e00] text-gray-300 hover:text-white flex items-center justify-center transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/brands-headquarter/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Brands Headquarter LinkedIn"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#fb8e00] text-gray-300 hover:text-white flex items-center justify-center transition-all duration-300"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-gray-400">
              <ShieldCheck className="w-4 h-4 text-[#fb8e00]" />
              <span>Meta &amp; Google Certified Partner Agency</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              NAVIGATION
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link href="/" className="hover:text-[#fb8e00] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-[#fb8e00] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#fb8e00] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-[#fb8e00] transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/#industries" className="hover:text-[#fb8e00] transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-[#fb8e00] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: 7 Core Services Links */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              SERVICES
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/services/performance-marketing" className="hover:text-[#fb8e00] transition-colors">
                  Performance Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/social-media-management" className="hover:text-[#fb8e00] transition-colors">
                  Social Media Management
                </Link>
              </li>
              <li>
                <Link href="/services/creative-production" className="hover:text-[#fb8e00] transition-colors">
                  Creative Production &amp; UGC
                </Link>
              </li>
              <li>
                <Link href="/services/graphic-design-and-branding" className="hover:text-[#fb8e00] transition-colors">
                  Graphic Design &amp; Branding
                </Link>
              </li>
              <li>
                <Link href="/services/influencer-marketing" className="hover:text-[#fb8e00] transition-colors">
                  Influencer Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/shopify-and-website-development" className="hover:text-[#fb8e00] transition-colors">
                  Shopify &amp; Web Development
                </Link>
              </li>
              <li>
                <Link href="/services/seo-and-digital-strategy" className="hover:text-[#fb8e00] transition-colors">
                  SEO &amp; Digital Strategy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Our Offices & Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              OUR OFFICES
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="space-y-0.5">
                <span className="font-semibold text-white block">Karachi (Main Branch)</span>
                <span className="text-gray-400">Karachi, Pakistan</span>
              </li>
              <li className="space-y-0.5">
                <span className="font-semibold text-gray-200 block">Lahore Branch</span>
                <span className="text-gray-400">Coming Soon</span>
              </li>
              <li className="space-y-0.5">
                <span className="font-semibold text-gray-200 block">Islamabad Branch</span>
                <span className="text-gray-400">Coming Soon</span>
              </li>
            </ul>

            <div className="pt-2 text-xs space-y-2 text-gray-400">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#fb8e00]" />
                <a href="mailto:hello@brandsheadquarter.com" className="hover:text-white transition-colors">
                  hello@brandsheadquarter.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#fb8e00]" />
                <a href="mailto:bdm@brandsheadquarter.com" className="hover:text-white transition-colors">
                  bdm@brandsheadquarter.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#fb8e00]" />
                <a href="tel:+923394115515" className="hover:text-white transition-colors">
                  +92 339 4115515
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {currentYear} Brands Headquarter. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-gray-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-gray-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/services" className="hover:text-gray-300 transition-colors">
              All Services
            </Link>
            <Link href="/case-studies" className="hover:text-gray-300 transition-colors">
              Case Studies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
