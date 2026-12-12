import React from "react";
import Link from "next/link";
import { ChevronRight, Truck, ShieldCheck, Clock } from "lucide-react";

export const metadata = {
  title: "Shipping Policy | Aura Attire",
  description: "Pan-India delivery details and timelines for Aura Attire streetwear orders.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-[80vh] bg-[#080808] py-8 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav className="flex items-center gap-2 text-xs text-[#AAA39A]">
          <Link href="/" className="hover:text-[#D4AF67] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6F572E]" />
          <span className="text-[#F5D78E]">Shipping Policy</span>
        </nav>

        <div className="border-b border-[#1B1B1B] pb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF67] font-semibold">LOGISTICS & DISPATCH</span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-wider text-[#F5F1E8] uppercase mt-1">
            SHIPPING & PAN-INDIA DELIVERY
          </h1>
        </div>

        <div className="bg-[#0E0E0E] border border-[#1B1B1B] rounded-sm p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[#AAA39A] leading-relaxed">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-[#1B1B1B]">
            <div className="p-4 bg-[#141414] border border-[#6F572E]/30 rounded text-center space-y-1">
              <Truck className="w-6 h-6 text-[#D4AF67] mx-auto" />
              <h3 className="font-serif text-xs font-bold text-[#F5F1E8] uppercase">Pan-India Reach</h3>
              <p className="text-[11px] text-[#AAA39A]">Covering 19,000+ PIN codes across India</p>
            </div>
            <div className="p-4 bg-[#141414] border border-[#6F572E]/30 rounded text-center space-y-1">
              <Clock className="w-6 h-6 text-[#D4AF67] mx-auto" />
              <h3 className="font-serif text-xs font-bold text-[#F5F1E8] uppercase">Express Dispatch</h3>
              <p className="text-[11px] text-[#AAA39A]">Orders dispatched within 24 to 48 hours</p>
            </div>
            <div className="p-4 bg-[#141414] border border-[#6F572E]/30 rounded text-center space-y-1">
              <ShieldCheck className="w-6 h-6 text-[#D4AF67] mx-auto" />
              <h3 className="font-serif text-xs font-bold text-[#F5F1E8] uppercase">Insured Transit</h3>
              <p className="text-[11px] text-[#AAA39A]">Tamper-proof luxury black & gold packaging</p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">1. Delivery Timelines</h2>
            <p>
              • <strong>Metro Cities (Mumbai, Delhi NCR, Bengaluru, Hyderabad, Chennai, Kolkata):</strong> 2 to 4 business days.
            </p>
            <p>
              • <strong>Rest of India (Tier 2 & Tier 3 cities):</strong> 4 to 6 business days.
            </p>
            <p>
              • <strong>Special drops & Pre-orders:</strong> Dates are clearly noted on the specific product page.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">2. Shipping Charges</h2>
            <p>
              We offer <strong>Free Express Shipping</strong> across all prepaid orders over ₹1,999. For orders below ₹1,999, a flat nominal shipping fee of ₹99 is applied at checkout.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-base font-bold text-[#F5F1E8] uppercase">3. Tracking Your Order</h2>
            <p>
              Once your order is picked up by our courier partners (BlueDart, Delhivery, or Xpressbees), a real-time live tracking link and AWB tracking number will be sent to your registered mobile number and email.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

