"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowRight, FileText } from "lucide-react";

interface NavbarProps {
  onOpenContact?: (service?: string) => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactClick = (service?: string) => {
    if (onOpenContact) {
      onOpenContact(service);
    } else {
      window.location.href = "/#contact";
    }
  };

  const navLinks = [
    { label: "Home", href: "/#hero" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/#industries" },
    { label: "Our Work", href: "/case-studies" },
    { label: "Client Portal", href: "/#portal" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pointer-events-none px-3 sm:px-6 transition-all duration-500 ease-out">
      {/* Floating Glass Capsule Navbar */}
      <div
        className={`pointer-events-auto mt-3 sm:mt-4 w-full max-w-6xl rounded-full transition-all duration-500 ease-out px-4 sm:px-6 py-2.5 sm:py-3 border ${
          isScrolled
            ? "bg-white/85 backdrop-blur-xl border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.08)] text-gray-900"
            : "bg-[#010101]/60 backdrop-blur-md border-white/10 text-white"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo Link */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center">
              <Image
                src={isScrolled ? "/images/brands-headquarter-logo.png" : "/images/brands-headquarter-logo-dark.png"}
                alt="Brands Headquarter"
                fill
                sizes="36px"
                className="object-contain"
                priority
              />
            </div>
            <span
              className={`font-black text-sm sm:text-base tracking-tight ${
                isScrolled ? "text-gray-900" : "text-white"
              }`}
            >
              brands<span className="text-[#fb8e00]">headquarter</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 ${
                  isScrolled
                    ? "text-gray-700 hover:text-[#fb8e00] hover:bg-gray-100/70"
                    : "text-gray-200 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons: Free Audit & Let's Talk */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {/* Free Audit Button */}
            <button
              onClick={() => handleContactClick("Free Brand Audit")}
              className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-bold border transition-all duration-300 shadow-xs hover:shadow-sm ${
                isScrolled
                  ? "border-gray-300/90 bg-white hover:border-[#fb8e00] hover:text-[#fb8e00] text-gray-800"
                  : "border-white/15 bg-white/[0.06] hover:border-[#fb8e00] text-gray-200 hover:text-white"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-[#fb8e00]" />
              <span>Free Audit</span>
            </button>

            {/* Let's Talk Button */}
            <button
              onClick={() => handleContactClick("General Inquiry")}
              className={`group inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs font-bold transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-[#fb8e00]/25 ${
                isScrolled
                  ? "bg-[#010101] text-white hover:bg-[#fb8e00]"
                  : "bg-[#fb8e00] text-white hover:bg-[#e07d00] shadow-[#fb8e00]/20"
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => handleContactClick("Free Brand Audit")}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold border ${
                isScrolled
                  ? "border-gray-200 bg-white text-gray-800"
                  : "border-white/15 bg-white/10 text-white"
              }`}
            >
              Free Audit
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-1.5 rounded-full ${
                isScrolled
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-gray-200 hover:bg-white/10"
              }`}
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown Capsule */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto mt-2 w-full max-w-5xl rounded-3xl bg-[#010101]/95 backdrop-blur-2xl border border-white/10 px-6 py-6 transition-all shadow-2xl animate-in fade-in slide-in-from-top-3 duration-200 text-white">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-semibold text-gray-200 hover:text-[#fb8e00] border-b border-white/10"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleContactClick("Free Brand Audit");
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-bold border border-white/20 bg-white/5 text-white shadow-xs"
              >
                <FileText className="w-4 h-4 text-[#fb8e00]" />
                <span>Get Free Brand Audit</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleContactClick("General Inquiry");
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-bold bg-[#fb8e00] text-white shadow-lg shadow-[#fb8e00]/25"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
