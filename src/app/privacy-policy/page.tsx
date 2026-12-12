import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Aura Attire",
  description: "Privacy policy and personal data protection for Aura Attire customers.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-[80vh] bg-[#080808] py-8 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav className="flex items-center gap-2 text-xs text-[#AAA39A]">
          <Link href="/" className="hover:text-[#D4AF67] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6F572E]" />
          <span className="text-[#F5D78E]">Privacy Policy</span>
        </nav>

        <div className="border-b border-[#1B1B1B] pb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF67] font-semibold">SECURITY & INTEGRITY</span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-wider text-[#F5F1E8] uppercase mt-1">
            PRIVACY POLICY
          </h1>
        </div>

        <div className="bg-[#0E0E0E] border border-[#1B1B1B] rounded-sm p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[#AAA39A] leading-relaxed">
          <p>
            At Aura Attire, we hold your trust with utmost reverence. This Privacy Policy details how we handle and protect your personal information when you browse our boutique or order our garments.
          </p>

          <div className="space-y-3">
            <h2 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">1. Information We Collect</h2>
            <p>
              When you purchase from Aura Attire, we collect standard delivery information including your name, shipping address, email address, and telephone number for shipment tracking and customer support.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">2. Payment Security</h2>
            <p>
              We do not store your credit card or debit card details. All online transactions are processed through RBI-approved, PCI-DSS compliant secure payment gateways with end-to-end 256-bit encryption.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">3. Contact Us</h2>
            <p>
              For privacy inquiries, contact our team via Instagram DM at <strong>@aura_attire9</strong> or email{" "}
              <a href="mailto:auraattire990@gmail.com" className="text-[#D4AF67] hover:underline font-semibold">
                auraattire990@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

