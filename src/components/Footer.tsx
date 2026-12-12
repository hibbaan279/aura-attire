"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import AuraLogo, { CircularSticker } from "./AuraLogo";

const InstagramIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const BRAND_EMAIL = "auraattire990@gmail.com";
const GMAIL_DRAFT_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  BRAND_EMAIL
)}&su=${encodeURIComponent("Aura Attire Inquiry")}&body=${encodeURIComponent(
  "Hi Aura Attire Team,\n\n"
)}`;

export const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#6F572E]/40 text-[#AAA39A] pt-12 sm:pt-16 pb-8 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-[#1B1B1B]">
          {/* Brand Col */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-4 sm:space-y-5">
            <AuraLogo size="lg" />
            <p className="text-xs leading-relaxed max-w-sm text-[#AAA39A]/90">
              Confidence is silent, style is eternal, aura is everything. Premium luxury streetwear engineered with heavyweight fabrics, drop-shoulder silhouettes, and timeless aesthetics.
            </p>
            <div className="flex items-center gap-4 pt-1 sm:pt-2">
              <a
                href="https://instagram.com/aura_attire9"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#6F572E]/50 flex items-center justify-center text-[#D4AF67] hover:text-[#080808] hover:bg-[#D4AF67] transition-all"
                aria-label="Instagram: @aura_attire9"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={GMAIL_DRAFT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#6F572E]/50 flex items-center justify-center text-[#D4AF67] hover:text-[#080808] hover:bg-[#D4AF67] transition-all"
                aria-label="Draft email to auraattire990@gmail.com"
                title="Draft email to auraattire990@gmail.com"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-xs font-serif font-semibold tracking-[0.2em] uppercase text-[#F5F1E8]">
              Collections
            </h4>
            <ul className="space-y-2 sm:space-y-2.5 text-xs">
              <li>
                <Link href="/shop?category=oversized-tshirts" className="hover:text-[#D4AF67] transition-colors">
                  Oversized T-Shirts
                </Link>
              </li>
              <li>
                <Link href="/shop?category=graphic-tees" className="hover:text-[#D4AF67] transition-colors">
                  Graphic Tees
                </Link>
              </li>
              <li>
                <Link href="/shop?category=essentials" className="hover:text-[#D4AF67] transition-colors">
                  Streetwear Essentials
                </Link>
              </li>
              <li>
                <Link href="/shop?category=exclusive-drops" className="hover:text-[#D4AF67] transition-colors">
                  Exclusive Drops
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-[#D4AF67] transition-colors">
                  Shop All Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-xs font-serif font-semibold tracking-[0.2em] uppercase text-[#F5F1E8]">
              Support & Policies
            </h4>
            <ul className="space-y-2 sm:space-y-2.5 text-xs">
              <li>
                <Link href="/shipping-policy" className="hover:text-[#D4AF67] transition-colors">
                  Shipping & Pan-India Delivery
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="hover:text-[#D4AF67] transition-colors">
                  Returns & Exchange Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#D4AF67] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-[#D4AF67] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/account/orders" className="hover:text-[#D4AF67] transition-colors">
                  Track My Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Circular Sticker & Contact */}
          <div className="space-y-4 flex flex-col items-start sm:items-start lg:items-center">
            <CircularSticker size={100} />
            <div className="text-[11px] space-y-1.5 text-left mt-1">
              <div className="flex items-center gap-1.5 text-[#AAA39A]">
                <MapPin className="w-3 h-3 text-[#D4AF67] flex-shrink-0" />
                <span>Pan-India Delivery</span>
              </div>
              <a
                href="https://instagram.com/aura_attire9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#AAA39A] hover:text-[#D4AF67] transition-colors"
              >
                <InstagramIcon className="w-3 h-3 text-[#D4AF67] flex-shrink-0" />
                <span className="text-[#D4AF67] font-semibold">@aura_attire9</span>
              </a>
              <a
                href={GMAIL_DRAFT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#AAA39A] hover:text-[#D4AF67] transition-colors"
              >
                <Mail className="w-3 h-3 text-[#D4AF67] flex-shrink-0" />
                <span>auraattire990@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-2 sm:gap-0 text-[11px] text-[#AAA39A]/60">
          <p>© 2026 Aura Attire. All rights reserved. Wear Your Aura.</p>
          <p className="mt-1 sm:mt-0 tracking-wider">
            PREMIUM STREETWEAR & MORE • MUMBAI, INDIA
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
