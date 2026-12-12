"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Filter, SlidersHorizontal, X, ChevronRight, Check } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/context/ProductContext";

function ShopContent() {
  const { products } = useProducts();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialBadge = searchParams.get("badge") || "all";
  const searchQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedBadge, setSelectedBadge] = useState<string>(initialBadge);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const categories = [
    { label: "All Collections", value: "all" },
    { label: "Oversized T-Shirts", value: "oversized-tshirts" },
    { label: "Graphic Tees", value: "graphic-tees" },
    { label: "Streetwear Essentials", value: "essentials" },
    { label: "Exclusive Drops", value: "exclusive-drops" },
  ];

  const badges = [
    { label: "All Badges", value: "all" },
    { label: "New Arrival", value: "NEW ARRIVAL" },
    { label: "Best Seller", value: "BEST SELLER" },
    { label: "Exclusive Drop", value: "EXCLUSIVE DROP" },
    { label: "Limited Edition", value: "LIMITED EDITION" },
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
        if (selectedBadge !== "all" && p.badge !== selectedBadge) return false;
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(query);
          const matchDesc = p.description.toLowerCase().includes(query);
          const matchCat = p.categoryName.toLowerCase().includes(query);
          if (!matchName && !matchDesc && !matchCat) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      });
  }, [products, selectedCategory, selectedBadge, searchQuery, sortBy]);

  const activeFilterCount =
    (selectedCategory !== "all" ? 1 : 0) + (selectedBadge !== "all" ? 1 : 0);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedBadge("all");
  };

  return (
    <div className="bg-[#080808] min-h-screen py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs text-[#AAA39A] mb-4 sm:mb-6">
          <Link href="/" className="hover:text-[#D4AF67] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6F572E]" />
          <span className="text-[#F5D78E]">Shop All</span>
          {searchQuery && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-[#6F572E]" />
              <span className="text-[#AAA39A] truncate max-w-[120px] sm:max-w-xs">
                &ldquo;{searchQuery}&rdquo;
              </span>
            </>
          )}
        </nav>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-[#1B1B1B] gap-4 mb-6 sm:mb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF67] font-semibold">
              STREETWEAR ARCHIVE
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold tracking-wider text-[#F5F1E8] uppercase mt-1">
              {searchQuery ? `SEARCH RESULTS FOR "${searchQuery}"` : "ALL COLLECTIONS & DROPS"}
            </h1>
            <p className="text-xs sm:text-sm text-[#AAA39A] mt-1">
              Showing {filteredProducts.length} luxury heavyweight pieces
            </p>
          </div>

          {/* Controls: Mobile Filter Trigger & Sort dropdown */}
          <div className="flex items-center gap-3 self-stretch md:self-auto justify-between md:justify-end">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-[#141414] border border-[#6F572E]/50 text-xs text-[#F5F1E8] rounded-sm hover:border-[#D4AF67] transition-colors"
            >
              <Filter className="w-3.5 h-3.5 text-[#D4AF67]" />
              <span>Filters {activeFilterCount > 0 && `(${activeFilterCount})`}</span>
            </button>

            <div className="flex items-center gap-2 flex-1 md:flex-initial justify-end">
              <span className="hidden sm:inline text-xs text-[#AAA39A]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")}
                className="bg-[#141414] border border-[#6F572E]/50 text-xs text-[#F5F1E8] px-3 py-2.5 rounded-sm focus:border-[#D4AF67] focus:outline-none cursor-pointer w-full sm:w-auto"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Desktop Sidebar & Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block space-y-6">
            <div className="p-5 bg-[#0E0E0E] border border-[#1B1B1B] rounded-sm space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-[#1B1B1B]">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#D4AF67]" />
                  <span className="text-xs font-serif font-bold uppercase tracking-wider text-[#F5F1E8]">
                    Filter Pieces
                  </span>
                </div>
                {activeFilterCount > 0 && (
                  <button
                    onClick={resetFilters}
                    className="text-[11px] text-[#D4AF67] hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Categories */}
              <div className="space-y-3">
                <h3 className="text-[11px] uppercase tracking-wider text-[#AAA39A] font-semibold">
                  Categories
                </h3>
                <div className="space-y-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setSelectedCategory(cat.value)}
                      className={`w-full flex items-center justify-between text-xs py-1.5 px-2 rounded-xs text-left transition-colors ${
                        selectedCategory === cat.value
                          ? "bg-[#D4AF67]/15 text-[#D4AF67] font-semibold"
                          : "text-[#AAA39A] hover:text-[#F5F1E8]"
                      }`}
                    >
                      <span>{cat.label}</span>
                      {selectedCategory === cat.value && <Check className="w-3.5 h-3.5 text-[#D4AF67]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Badges / Drops */}
              <div className="space-y-3 pt-4 border-t border-[#1B1B1B]">
                <h3 className="text-[11px] uppercase tracking-wider text-[#AAA39A] font-semibold">
                  Drop Status
                </h3>
                <div className="space-y-1.5">
                  {badges.map((b) => (
                    <button
                      key={b.value}
                      onClick={() => setSelectedBadge(b.value)}
                      className={`w-full flex items-center justify-between text-xs py-1.5 px-2 rounded-xs text-left transition-colors ${
                        selectedBadge === b.value
                          ? "bg-[#D4AF67]/15 text-[#D4AF67] font-semibold"
                          : "text-[#AAA39A] hover:text-[#F5F1E8]"
                      }`}
                    >
                      <span>{b.label}</span>
                      {selectedBadge === b.value && <Check className="w-3.5 h-3.5 text-[#D4AF67]" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center space-y-4 bg-[#141414] border border-[#1B1B1B] rounded-sm p-8">
                <h3 className="font-serif text-lg font-bold text-[#F5F1E8]">No Pieces Found</h3>
                <p className="text-xs text-[#AAA39A] max-w-sm mx-auto">
                  Try adjusting your filters or search keywords to explore more pieces in our archive.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-[#D4AF67] text-[#080808] text-xs font-bold uppercase tracking-wider rounded-sm hover:bg-[#F5D78E] transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </main>
        </div>

        {/* Mobile Filter Bottom Sheet / Modal */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              onClick={() => setMobileFilterOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <div className="relative ml-auto w-full max-w-xs bg-[#0E0E0E] h-full p-6 flex flex-col justify-between border-l border-[#6F572E]/50 overflow-y-auto">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#1B1B1B]">
                  <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-[#F5F1E8]">
                    Filter Archive
                  </h3>
                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="p-1 text-[#AAA39A] hover:text-[#D4AF67]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Categories */}
                <div className="space-y-2">
                  <h4 className="text-[11px] uppercase tracking-wider text-[#AAA39A] font-semibold">
                    Category
                  </h4>
                  <div className="space-y-1">
                    {categories.map((c) => (
                      <button
                        key={c.value}
                        onClick={() => setSelectedCategory(c.value)}
                        className={`w-full flex items-center justify-between text-xs py-2 px-2.5 rounded text-left ${
                          selectedCategory === c.value
                            ? "bg-[#D4AF67] text-[#080808] font-bold"
                            : "text-[#AAA39A] hover:bg-[#141414]"
                        }`}
                      >
                        <span>{c.label}</span>
                        {selectedCategory === c.value && <Check className="w-3.5 h-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Badges */}
                <div className="space-y-2 pt-3 border-t border-[#1B1B1B]">
                  <h4 className="text-[11px] uppercase tracking-wider text-[#AAA39A] font-semibold">
                    Drop Status
                  </h4>
                  <div className="space-y-1">
                    {badges.map((b) => (
                      <button
                        key={b.value}
                        onClick={() => setSelectedBadge(b.value)}
                        className={`w-full flex items-center justify-between text-xs py-2 px-2.5 rounded text-left ${
                          selectedBadge === b.value
                            ? "bg-[#D4AF67] text-[#080808] font-bold"
                            : "text-[#AAA39A] hover:bg-[#141414]"
                        }`}
                      >
                        <span>{b.label}</span>
                        {selectedBadge === b.value && <Check className="w-3.5 h-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#1B1B1B] space-y-2">
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full py-3 bg-[#D4AF67] text-[#080808] text-xs font-bold uppercase tracking-wider rounded-sm"
                >
                  Apply Filters ({filteredProducts.length})
                </button>
                {activeFilterCount > 0 && (
                  <button
                    onClick={resetFilters}
                    className="w-full py-2 bg-transparent text-xs text-[#AAA39A] hover:text-[#D4AF67]"
                  >
                    Reset All
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080808] p-8 text-center text-xs text-[#AAA39A]">Loading catalog...</div>}>
      <ShopContent />
    </Suspense>
  );
}

