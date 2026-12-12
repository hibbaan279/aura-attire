import React from "react";
import Link from "next/link";
import { ChevronRight, RotateCcw } from "lucide-react";

export const metadata = {
  title: "Return & Exchange Policy | Aura Attire",
  description: "7-day hassle-free size exchange and return policy for Aura Attire streetwear.",
};

export default function ReturnPolicyPage() {
  return (
    <div className="min-h-[80vh] bg-[#080808] py-8 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav className="flex items-center gap-2 text-xs text-[#AAA39A]">
          <Link href="/" className="hover:text-[#D4AF67] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6F572E]" />
          <span className="text-[#F5D78E]">Returns & Exchange</span>
        </nav>

        <div className="border-b border-[#1B1B1B] pb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF67] font-semibold">CUSTOMER PROMISE</span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-wider text-[#F5F1E8] uppercase mt-1">
            RETURNS & EXCHANGE POLICY
          </h1>
        </div>

        <div className="bg-[#0E0E0E] border border-[#1B1B1B] rounded-sm p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[#AAA39A] leading-relaxed">
          <div className="p-4 bg-[#141414] border border-[#6F572E]/40 rounded flex items-start gap-3">
            <RotateCcw className="w-5 h-5 text-[#D4AF67] flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-serif text-xs font-bold text-[#F5F1E8] uppercase">7-Day Hassle-Free Window</h3>
              <p className="text-[11px] text-[#AAA39A] mt-0.5">
                We provide a 7-day return and exchange window from the date of package delivery.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">1. Exchange Criteria</h2>
            <p>
              To be eligible for an exchange or refund, the garment must be in its original, unworn, and unwashed condition with all original tags attached and inside the original Aura Attire packaging.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">2. Size Exchanges</h2>
            <p>
              Streetwear fit is everything. If you prefer a more oversized drape or a snugger silhouette, we offer 1 free size exchange per order.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">3. How to Initiate a Return</h2>
            <p>
              Contact our team via Instagram DM at <strong>@aura_attire9</strong> or email{" "}
              <a href="mailto:auraattire990@gmail.com" className="text-[#D4AF67] hover:underline font-semibold">
                auraattire990@gmail.com
              </a>{" "}
              with your Order ID and photo of the garment. Our courier partner will schedule a reverse pickup from your doorstep.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

