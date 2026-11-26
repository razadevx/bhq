import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield, Mail, Phone, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Brands Headquarter",
  description:
    "Privacy Policy for Brands Headquarter — Learn how we collect, protect, and handle client and visitor data in compliance with digital advertising and privacy standards.",
};

export default function PrivacyPolicyPage() {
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
              <Shield className="w-3.5 h-3.5" />
              <span>Legal &amp; Compliance</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-sm text-gray-400">
              Last updated: November 2026 · Brands Headquarter (PVT) Ltd.
            </p>
          </div>

          {/* Content Body */}
          <div className="space-y-10 text-gray-300 text-sm sm:text-base leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white tracking-tight">
                1. Overview &amp; Scope
              </h2>
              <p>
                At Brands Headquarter (&quot;BHQ&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), we respect your privacy and are committed to protecting the personal data of our website visitors, clients, and partners. This Privacy Policy outlines how we collect, store, process, and safeguard your information when you interact with our website (<span className="text-white font-mono text-xs">www.brandsheadquarter.com</span>) and when you engage our performance marketing, creative, and digital strategy services.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white tracking-tight">
                2. Information We Collect
              </h2>
              <p>We may collect information directly from you or automatically through your use of our site:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400 pl-2">
                <li>
                  <strong className="text-white">Direct Inquiries:</strong> Contact details such as your full name, business email address, phone/WhatsApp number, company name, website URL, and monthly advertising budget when you request a free audit or strategy call.
                </li>
                <li>
                  <strong className="text-white">Client Portal Data:</strong> Billing information, commercial contracts, brand assets, and creative deliverables required for executing campaign management.
                </li>
                <li>
                  <strong className="text-white">Technical Analytics:</strong> IP address, browser type, device information, operating system, pages viewed, time spent on pages, and referral source.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white tracking-tight">
                3. Advertising Pixels &amp; Tracking Technologies
              </h2>
              <p>
                As a performance marketing agency, we utilize industry-standard analytics and conversion tracking tools on our website to measure campaign efficiency and optimize user experience. These include:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-400 pl-2">
                <li><strong className="text-white">Meta Pixel &amp; Conversions API (CAPI):</strong> Used to measure advertising performance and deliver relevant ads on Facebook and Instagram.</li>
                <li><strong className="text-white">Google Analytics 4 &amp; Google Tag Manager:</strong> Used to analyze traffic sources, visitor engagement, and site navigation.</li>
                <li><strong className="text-white">Cookies:</strong> Session and persistent cookies that remember preferences and ensure security across our forms.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white tracking-tight">
                4. How We Use Your Data
              </h2>
              <p>We use collected data solely for legitimate business purposes:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400 pl-2">
                <li>To conduct free account audits and deliver customized marketing growth proposals.</li>
                <li>To provide, manage, and optimize ongoing advertising, branding, and development services.</li>
                <li>To communicate project updates, performance reports, and billing statements.</li>
                <li>To detect fraud, prevent security breaches, and ensure compliance with platform policies.</li>
              </ul>
              <p className="font-medium text-white">
                We never sell, rent, or trade your personal or business data to third-party data brokers.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white tracking-tight">
                5. Data Protection &amp; Confidentiality
              </h2>
              <p>
                We implement robust technical and organizational security measures to protect your proprietary marketing data, ad accounts, and personal information. All communications and client ad account access are restricted under strict non-disclosure obligations (NDA).
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-white tracking-tight">
                6. Contact Our Privacy Officer
              </h2>
              <p>
                If you have questions regarding this Privacy Policy, your personal data, or wish to request data deletion, please contact our team:
              </p>
              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3 mt-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#fb8e00]" />
                  <span className="text-gray-300">Email:</span>
                  <a href="mailto:hello@brandsheadquarter.com" className="text-white hover:text-[#fb8e00] transition-colors">
                    hello@brandsheadquarter.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#fb8e00]" />
                  <span className="text-gray-300">Phone / WhatsApp:</span>
                  <a href="tel:+923394115515" className="text-white hover:text-[#fb8e00] transition-colors">
                    +92 339 4115515
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#fb8e00]" />
                  <span className="text-gray-300">Main Branch:</span>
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
