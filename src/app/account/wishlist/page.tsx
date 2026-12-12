"use client";

import React from "react";
import Link from "next/link";
import { Heart, ChevronRight } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  const wishlistedProducts = wishlist;

  return (
    <div className="min-h-[80vh] bg-[#080808] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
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
          <span className="text-[#F5D78E]">Wishlist</span>
        </nav>

        <div className="flex items-center justify-between border-b border-[#1B1B1B] pb-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF67] font-semibold">
              YOUR SAVED DROPS
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-[#F5F1E8] uppercase mt-1">
              WISHLIST ({wishlistedProducts.length})
            </h1>
          </div>
          <Link
            href="/shop"
            className="text-xs font-semibold uppercase tracking-wider text-[#D4AF67] hover:text-[#F5D78E] flex items-center gap-1"
          >
            <span>Continue Shopping</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {wishlistedProducts.length === 0 ? (
          <div className="p-12 text-center bg-[#0E0E0E] border border-[#1B1B1B] rounded-sm space-y-4">
            <Heart className="w-12 h-12 text-[#6F572E] mx-auto stroke-1" />
            <h3 className="font-serif text-lg font-bold text-[#F5F1E8] uppercase">Your wishlist is empty</h3>
            <p className="text-xs text-[#AAA39A] max-w-sm mx-auto">
              Explore our luxury streetwear collections and tap the heart icon on any piece to save it here.
            </p>
            <Link
              href="/shop"
              className="inline-block px-6 py-3 bg-[#D4AF67] text-[#080808] text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-[#F5D78E] transition-colors"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {wishlistedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
