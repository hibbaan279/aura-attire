import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata = {
  title: "Terms & Conditions | Aura Attire",
  description: "Terms and conditions for Aura Attire streetwear purchases and services.",
};

export default function TermsPage() {
  return (
    <div className="min-h-[80vh] bg-[#080808] py-8 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav className="flex items-center gap-2 text-xs text-[#AAA39A]">
          <Link href="/" className="hover:text-[#D4AF67] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6F572E]" />
          <span className="text-[#F5D78E]">Terms & Conditions</span>
        </nav>

        <div className="border-b border-[#1B1B1B] pb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF67] font-semibold">LEGAL & STORE POLICIES</span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-wider text-[#F5F1E8] uppercase mt-1">
            TERMS & CONDITIONS
          </h1>
        </div>

        <div className="bg-[#0E0E0E] border border-[#1B1B1B] rounded-sm p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[#AAA39A] leading-relaxed">
          <p>
            Welcome to Aura Attire. By accessing our platform or purchasing any of our apparel drops, you agree to comply with and be bound by the following terms and conditions.
          </p>

          <div className="space-y-3">
            <h2 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">1. Product Availability & Drops</h2>
            <p>
              Aura Attire designs and sells limited edition drops. Due to limited run quantities, items in your cart are not reserved until checkout is fully completed.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">2. Pricing & Intellectual Property</h2>
            <p>
              All prices are listed in Indian Rupees (₹ INR) inclusive of applicable taxes. All artwork, seraphim graphics, branding typography, and photography are proprietary to Aura Attire.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">3. Customer Support</h2>
            <p>
              Connect with our brand community on Instagram: <strong>@aura_attire9</strong> or email{" "}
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

