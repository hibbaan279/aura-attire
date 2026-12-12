"use client";

import React from "react";
import Link from "next/link";
import { Package, ChevronRight } from "lucide-react";

export default function OrdersPage() {
  return (
    <div className="min-h-[80vh] bg-[#080808] py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#AAA39A]">
          <Link href="/" className="hover:text-[#D4AF67] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6F572E]" />
          <Link href="/account" className="hover:text-[#D4AF67] transition-colors">
            Account
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6F572E]" />
          <span className="text-[#F5D78E]">Orders</span>
        </nav>

        <div className="border-b border-[#1B1B1B] pb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF67] font-semibold">
            PAN-INDIA DELIVERY
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-[#F5F1E8] uppercase mt-1">
            MY ORDERS & SHIPMENTS
          </h1>
        </div>

        <div className="p-8 sm:p-12 text-center bg-[#0E0E0E] border border-[#1B1B1B] rounded-sm space-y-4">
          <div className="w-12 h-12 rounded-full border border-[#6F572E] bg-[#141414] flex items-center justify-center text-[#D4AF67] mx-auto">
            <Package className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-lg font-bold text-[#F5F1E8] uppercase">
            No active orders placed yet
          </h3>
          <p className="text-xs text-[#AAA39A] max-w-sm mx-auto">
            When you complete an order on Aura Attire, your tracking number, courier partner (BlueDart/Delhivery), and live shipment updates will be displayed here.
          </p>
          <Link
            href="/shop"
            className="inline-block px-6 py-3 bg-[#D4AF67] text-[#080808] text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-[#F5D78E] transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

