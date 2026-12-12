"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  ArrowRight,
  Truck,
  Flame,
  Award,
  ChevronRight,
} from "lucide-react";
import { CircularSticker } from "@/components/AuraLogo";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/context/ProductContext";

export default function HomePage() {
  const { products } = useProducts();

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4);

  const collections = [
    {
      title: "Oversized T-Shirts",
      desc: "Heavyweight 280 GSM French Terry fits",
      slug: "oversized-tshirts",
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop",
    },
    {
      title: "Graphic Tees",
      desc: "Gothic seraph & archangel artworks",
      slug: "graphic-tees",
      image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop",
    },
    {
      title: "Streetwear Essentials",
      desc: "Earth tones & vintage charcoal basics",
      slug: "essentials",
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop",
    },
    {
      title: "Exclusive Drops",
      desc: "Limited runs numbered for collectors",
      slug: "exclusive-drops",
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  return (
    <div className="flex flex-col bg-[#080808] overflow-hidden w-full">
      {/* 1. HERO SECTION - Modeled on the poster with the luxury gold clothing rack, angel tee, and brand typography */}
      <section className="relative min-h-[calc(100svh-64px)] sm:min-h-[85vh] flex items-center justify-center border-b border-[#6F572E]/30 bg-gradient-to-b from-[#080808] via-[#0E0E0E] to-[#080808]">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[320px] sm:w-[600px] h-[200px] sm:h-[300px] bg-[#D4AF67]/10 blur-[100px] sm:blur-[130px] pointer-events-none rounded-full" />
        <div className="absolute -top-24 right-4 sm:right-10 w-60 sm:w-96 h-60 sm:h-96 bg-[#D4AF67]/5 blur-[80px] sm:blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-[#6F572E]/60 bg-[#141414]/80 text-[#D4AF67] text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] sm:tracking-[0.25em] uppercase">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F5D78E] animate-pulse" />
                <span>YOUR STYLE. OUR MISSION.</span>
              </div>

              {/* Main Headline */}
              <div className="space-y-1">
                <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-[0.06em] sm:tracking-[0.1em] text-[#F5F1E8] uppercase leading-[1.15] break-words">
                  WEAR YOUR <span className="gold-shimmer-text">AURA.</span>
                </h1>
                <p className="font-serif text-xs sm:text-sm md:text-base tracking-[0.18em] sm:tracking-[0.3em] uppercase text-[#D4AF67] font-medium pt-1">
                  Confidence is silent, style is eternal, aura is everything.
                </p>
              </div>

              <p className="text-xs sm:text-sm md:text-base text-[#AAA39A] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Premium heavyweight streetwear engineered for high aura. From gothic seraphim graphic drops to vintage washed drop-shoulder essentials. Built for comfort, made to last.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2 sm:pt-3 w-full">
                <Link
                  href="/shop"
                  className="w-full sm:w-auto px-6 sm:px-8 py-3.5 bg-[#D4AF67] hover:bg-[#F5D78E] text-[#080808] text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em] rounded-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,103,0.35)]"
                >
                  <span>SHOP NOW</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/shop?badge=EXCLUSIVE%20DROP"
                  className="w-full sm:w-auto px-6 sm:px-8 py-3.5 bg-transparent border border-[#6F572E] hover:border-[#D4AF67] text-[#F5F1E8] hover:text-[#D4AF67] text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em] rounded-sm transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>EXPLORE NEW DROPS</span>
                </Link>
              </div>

              {/* Poster 3-benefit pill strip */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-5 sm:pt-6 border-t border-[#1B1B1B] max-w-lg mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <p className="text-[11px] sm:text-xs font-serif font-bold text-[#F5F1E8]">PREMIUM</p>
                  <p className="text-[9px] sm:text-[10px] text-[#AAA39A] leading-tight mt-0.5">Heavyweight 280 GSM</p>
                </div>
                <div className="text-center lg:text-left border-x border-[#1B1B1B] px-1 sm:px-2">
                  <p className="text-[11px] sm:text-xs font-serif font-bold text-[#F5F1E8]">TRENDY</p>
                  <p className="text-[9px] sm:text-[10px] text-[#AAA39A] leading-tight mt-0.5">Oversized Fit</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-[11px] sm:text-xs font-serif font-bold text-[#F5F1E8]">PAN-INDIA</p>
                  <p className="text-[9px] sm:text-[10px] text-[#AAA39A] leading-tight mt-0.5">Express Delivery</p>
                </div>
              </div>
            </div>

            {/* Right Visual Column — Poster composition with circular sticker & apparel rack preview */}
            <div className="lg:col-span-5 relative flex justify-center w-full">
              <div className="relative w-full max-w-xs sm:max-w-md">
                {/* Gold Frame Container */}
                <div className="relative p-2 rounded-sm border border-[#6F572E]/60 bg-[#141414] shadow-2xl">
                  <div className="relative aspect-[4/5] rounded overflow-hidden bg-[#080808]">
                    <Image
                      src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop"
                      alt="Aura Attire Archangel Streetwear Tee"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 450px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80" />

                    {/* Overlay Tag */}
                    <div className="absolute bottom-3 sm:bottom-5 left-3 sm:left-5 right-3 sm:right-5 p-3 sm:p-4 rounded bg-[#080808]/90 border border-[#6F572E]/60 backdrop-blur-md">
                      <div className="flex justify-between items-center gap-2">
                        <div className="min-w-0">
                          <p className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[#D4AF67] truncate">
                            SEASON 01 • SIGNATURE DROP
                          </p>
                          <h4 className="font-serif text-xs sm:text-sm font-bold text-[#F5F1E8] truncate">
                            Aura Archangel Heavyweight Tee
                          </h4>
                        </div>
                        <span className="font-mono text-xs sm:text-sm font-bold text-[#F5D78E] flex-shrink-0">
                          ₹1,499
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating circular sticker badge matching poster */}
                <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 hidden sm:block">
                  <CircularSticker size={105} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE CORE PILLARS FROM POSTER */}
      <section className="py-10 sm:py-12 bg-[#0E0E0E] border-b border-[#1B1B1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {/* Box 1 */}
            <div className="p-4 sm:p-6 bg-[#141414] border border-[#6F572E]/30 rounded-sm flex items-start gap-3.5 sm:gap-4 hover:border-[#D4AF67] transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#6F572E] bg-[#080808] flex items-center justify-center text-[#D4AF67] flex-shrink-0">
                <Award className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xs sm:text-sm font-bold text-[#F5F1E8] tracking-wider uppercase">
                  PREMIUM QUALITY
                </h3>
                <p className="text-xs text-[#AAA39A] mt-1">
                  Long lasting comfort, high-density cotton, and reinforced drop stitching.
                </p>
              </div>
            </div>

            {/* Box 2 */}
            <div className="p-4 sm:p-6 bg-[#141414] border border-[#6F572E]/30 rounded-sm flex items-start gap-3.5 sm:gap-4 hover:border-[#D4AF67] transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#6F572E] bg-[#080808] flex items-center justify-center text-[#D4AF67] flex-shrink-0">
                <Flame className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xs sm:text-sm font-bold text-[#F5F1E8] tracking-wider uppercase">
                  TRENDY DESIGNS
                </h3>
                <p className="text-xs text-[#AAA39A] mt-1">
                  Bold aesthetics for the new generation. Curated for maximum aura and presence.
                </p>
              </div>
            </div>

            {/* Box 3 */}
            <div className="p-4 sm:p-6 bg-[#141414] border border-[#6F572E]/30 rounded-sm flex items-start gap-3.5 sm:gap-4 hover:border-[#D4AF67] transition-all sm:col-span-2 md:col-span-1">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#6F572E] bg-[#080808] flex items-center justify-center text-[#D4AF67] flex-shrink-0">
                <Truck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xs sm:text-sm font-bold text-[#F5F1E8] tracking-wider uppercase">
                  EXCLUSIVE DROPS
                </h3>
                <p className="text-xs text-[#AAA39A] mt-1">
                  Limited production batches. Once sold out, they never return to standard catalog.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-10 pb-4 border-b border-[#1B1B1B] gap-2">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF67] font-semibold">
              CURATED CATALOG
            </span>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-wider text-[#F5F1E8] uppercase mt-1">
              FEATURED COLLECTIONS
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF67] hover:text-[#F5D78E] flex items-center gap-1 self-start sm:self-auto"
          >
            <span>View All Collections</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {collections.map((col) => (
            <Link
              key={col.slug}
              href={`/shop?category=${col.slug}`}
              className="group relative aspect-[3/4] rounded-sm overflow-hidden border border-[#1B1B1B] hover:border-[#6F572E] transition-all"
            >
              <Image
                src={col.image}
                alt={col.title}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent" />

              <div className="absolute bottom-3 sm:bottom-5 inset-x-3 sm:inset-x-5 space-y-0.5 sm:space-y-1">
                <h3 className="font-serif text-xs sm:text-base font-bold text-[#F5F1E8] group-hover:text-[#D4AF67] transition-colors line-clamp-1">
                  {col.title}
                </h3>
                <p className="text-[9px] sm:text-[11px] text-[#AAA39A] line-clamp-1 hidden xs:block">{col.desc}</p>
                <div className="pt-1 sm:pt-2 flex items-center gap-1 text-[9px] sm:text-[10px] font-bold tracking-widest text-[#D4AF67] uppercase">
                  <span>DISCOVER</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS GRID */}
      <section className="py-12 sm:py-16 bg-[#0B0B0B] border-y border-[#1B1B1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-10 pb-4 border-b border-[#1B1B1B] gap-2">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF67] font-semibold">
                HOTTEST RELEASES
              </span>
              <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-wider text-[#F5F1E8] uppercase mt-1">
                BEST SELLERS & DROPS
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF67] hover:text-[#F5D78E] flex items-center gap-1 self-start sm:self-auto"
            >
              <span>Explore All Products</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. BRAND STORY: "FASHION THAT SPEAKS AURA" */}
      <section id="about" className="py-16 sm:py-24 relative overflow-hidden bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Story Text */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#D4AF67] font-semibold">
                OUR PHILOSOPHY
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-wider text-[#F5F1E8] leading-tight">
                FASHION THAT <span className="text-[#D4AF67]">SPEAKS AURA.</span>
              </h2>

              <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-[#AAA39A] leading-relaxed">
                <p>
                  Aura Attire was born out of an obsession with presence. We believe what you wear is not merely fabric—it is your personal energy, your confidence, and your statement to the world before you say a single word.
                </p>
                <p>
                  Every garment is developed through meticulous fabric sourcing, pairing dense heavyweight French Terry cotton with relaxed streetwear drape. Our gothic typography, winged seraphim, and metallic gold accents evoke timeless elegance inspired by classical art and modern metropolitan culture.
                </p>
              </div>

              {/* Poster 3 Bullet Points */}
              <div className="space-y-2.5 sm:space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#1B1B1B] border border-[#6F572E] flex items-center justify-center text-[#D4AF67] flex-shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-[#F5F1E8] font-medium">
                    PREMIUM FABRICS — Built for comfort. Made to last.
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#1B1B1B] border border-[#6F572E] flex items-center justify-center text-[#D4AF67] flex-shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-[#F5F1E8] font-medium">
                    MODERN STREETWEAR — Bold designs for the new generation.
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#1B1B1B] border border-[#6F572E] flex items-center justify-center text-[#D4AF67] flex-shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-[#F5F1E8] font-medium">
                    DELIVERING ACROSS INDIA — Fast, reliable & pan-India delivery.
                  </span>
                </div>
              </div>
            </div>

            {/* Poster QR code & Instagram feature */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <div className="p-5 sm:p-6 bg-[#141414] border border-[#6F572E]/60 rounded-sm text-center space-y-4 max-w-sm w-full shadow-2xl relative">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF67] font-semibold">
                    OFFICIAL COMMUNITY
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#F5F1E8] tracking-wider uppercase mt-1">
                    SCAN & CONNECT
                  </h3>
                  <p className="text-xs text-[#AAA39A] mt-1">
                    Scan with your camera or tap below to follow our official Instagram for exclusive drops and secret codes.
                  </p>
                </div>

                {/* Branded Instagram QR Code */}
                <a
                  href="https://instagram.com/aura_attire9"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Scan or tap to open Instagram @aura_attire9"
                  className="block relative group mx-auto w-48 sm:w-56 aspect-square p-2.5 bg-[#080808] border border-[#6F572E]/70 rounded hover:border-[#D4AF67] transition-all shadow-[0_0_25px_rgba(212,175,103,0.18)] hover:shadow-[0_0_35px_rgba(212,175,103,0.35)]"
                >
                  <Image
                    src="/instagram-qr.png"
                    alt="Aura Attire Official Instagram QR Code @aura_attire9"
                    width={224}
                    height={224}
                    className="w-full h-full object-contain rounded group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute inset-1 rounded border border-dashed border-[#D4AF67]/30 pointer-events-none group-hover:border-[#D4AF67]/70 transition-colors" />
                </a>

                <a
                  href="https://instagram.com/aura_attire9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#080808] border border-[#1B1B1B] hover:border-[#6F572E] rounded flex flex-col items-center transition-colors group block"
                >
                  <span className="text-sm font-bold tracking-wider text-[#D4AF67] group-hover:text-[#F5D78E]">
                    @aura_attire9
                  </span>
                  <span className="text-[10px] text-[#AAA39A] uppercase tracking-widest mt-0.5">
                    SCAN WITH CAMERA • OR TAP TO CONNECT
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
