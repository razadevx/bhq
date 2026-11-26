import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText, Mail, Phone, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | Brands Headquarter",
  description:
    "Terms of Service for Brands Headquarter — Standard business engagement terms, deliverables, billing policies, and client responsibilities.",
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#010101] text-white selection:bg-[#fb8e00]/20 selection:text-white">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb / Back Link */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-[#fb8e00] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Header */}
          <div className="mb-12 border-b border-white/10 pb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#fb8e00] bg-orange-500/10 border border-[#fb8e00]/20 mb-4">
              <FileText className="w-3.5 h-3.5" />
              <span>Client Agreement &amp; Terms</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-sm text-gray-400">
              Effective Date: November 2026 · Brands Headquarter
            </p>
          </div>

          {/* Content Body */}
          <div className="space-y-10 text-gray-300 text-sm sm:text-base leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white tracking-tight">
                1. Agreement to Terms
              </h2>
              <p>
                By accessing our website (<span className="text-white font-mono text-xs">brandsheadquarter.com</span>) or contracting Brands Headquarter for any services (including Performance Marketing, Creative Production, Social Media Management, Branding, Shopify Development, Influencer Marketing, or SEO), you agree to be bound by these Terms of Service and any attached Statements of Work (SOW).
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white tracking-tight">
                2. Scope of Services &amp; Deliverables
              </h2>
              <p>
                Brands Headquarter provides specialized digital marketing, development, and creative services as mutually agreed upon in writing through our formal service proposals or retainers:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-400 pl-2">
                <li>
                  <strong className="text-white">Performance Marketing:</strong> Campaign structure, ad copywriting, media buying, testing, and continuous optimization across Meta, Google, and TikTok platforms.
                </li>
                <li>
                  <strong className="text-white">Creative &amp; UGC Production:</strong> Direct-response reels, UGC video editing, product shoots, and graphic designs provided per agreed monthly delivery cadence.
                </li>
                <li>
                  <strong className="text-white">Shopify &amp; Web Development:</strong> Design, development, theme customization, and speed optimization for e-commerce stores.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white tracking-tight">
                3. Advertising Spend &amp; Platform Fees
              </h2>
              <p>
                Unless explicitly agreed under an all-inclusive media management contract, ad spend paid to ad platforms (Meta Ads, Google Ads, TikTok Ads) is billed directly by those platforms to the client&apos;s credit card or credit line. The client remains responsible for platform charges, taxes, and maintaining valid payment methods on ad accounts.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white tracking-tight">
                4. Intellectual Property &amp; Brand Assets
              </h2>
              <p>
                Upon receipt of full payment for agreed creative and development services:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-400 pl-2">
                <li>All final approved creative deliverables, video assets, graphics, and custom Shopify themes belong exclusively to the client.</li>
                <li>Brands Headquarter retains the right to showcase delivered work, anonymized metrics, and creative samples in agency portfolio case studies and marketing materials unless a specific NDA is executed.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white tracking-tight">
                5. Billing, Invoices &amp; Retainers
              </h2>
              <p>
                Agency retainers and monthly management fees are invoiced in advance of each monthly service cycle. Invoices are payable within seven (7) business days of issuance via direct bank transfer or approved digital payment channels.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white tracking-tight">
                6. Governing Law &amp; Inquiries
              </h2>
              <p>
                These terms are governed by the laws of Pakistan. For commercial inquiries, contract reviews, or billing clarifications:
              </p>
              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3 mt-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#fb8e00]" />
                  <span className="text-gray-300">Business Inquiries:</span>
                  <a href="mailto:bdm@brandsheadquarter.com" className="text-white hover:text-[#fb8e00] transition-colors">
                    bdm@brandsheadquarter.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#fb8e00]" />
                  <span className="text-gray-300">Call / WhatsApp:</span>
                  <a href="tel:+923394115515" className="text-white hover:text-[#fb8e00] transition-colors">
                    +92 339 4115515
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#fb8e00]" />
                  <span className="text-gray-300">Head Office:</span>
                  <span className="text-white">Karachi, Pakistan</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
