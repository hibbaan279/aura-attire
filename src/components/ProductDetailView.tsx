"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RotateCcw,
  ChevronRight,
} from "lucide-react";
import { Product } from "@/types";
import { useProducts } from "@/context/ProductContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/ProductCard";

interface ProductDetailViewProps {
  initialProduct?: Product;
  slug: string;
}

export function ProductDetailView({ initialProduct, slug }: ProductDetailViewProps) {
  const router = useRouter();
  const { products, getProductBySlug, isLoaded } = useProducts();

  const product = initialProduct || getProductBySlug(slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<"S" | "M" | "L" | "XL" | "XXL">(
    product?.sizes[0] || "M"
  );
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState("");

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  if (!product) {
    if (!isLoaded) {
      return (
        <div className="bg-[#080808] min-h-[70vh] flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-8 h-8 border-2 border-[#D4AF67] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-[#AAA39A] uppercase tracking-widest">Loading garment details...</p>
          </div>
        </div>
      );
    }
    return (
      <div className="bg-[#080808] min-h-[70vh] flex items-center justify-center p-4">
        <div className="text-center space-y-4 max-w-md">
          <h2 className="font-serif text-2xl font-bold text-[#F5F1E8] uppercase">Product Not Found</h2>
          <p className="text-xs text-[#AAA39A]">The requested streetwear piece may be sold out or no longer available.</p>
          <Link
            href="/shop"
            className="inline-block px-6 py-3 bg-[#D4AF67] text-[#080808] text-xs font-bold uppercase tracking-widest rounded-sm"
          >
            Explore All Products
          </Link>
        </div>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError("Please select a size first.");
      return;
    }
    setSizeError("");
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      quantity,
    });
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      setSizeError("Please select a size first.");
      return;
    }
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      quantity,
    });
    router.push("/checkout");
  };

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <div className="bg-[#080808] min-h-screen py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs text-[#AAA39A] mb-6 sm:mb-8 overflow-x-auto py-1">
          <Link href="/" className="hover:text-[#D4AF67] transition-colors whitespace-nowrap">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6F572E] flex-shrink-0" />
          <Link href="/shop" className="hover:text-[#D4AF67] transition-colors whitespace-nowrap">
            Shop
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6F572E] flex-shrink-0" />
          <span className="text-[#F5D78E] truncate max-w-[150px] sm:max-w-xs">{product.name}</span>
        </nav>

        {/* Product Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12">
          {/* Images Gallery */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden border border-[#6F572E]/40 bg-[#141414]">
              <Image
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-center"
              />
              {product.badge && (
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-[#080808]/90 border border-[#6F572E] text-[#D4AF67] text-[9px] sm:text-[10px] font-bold tracking-[0.2em] px-2.5 sm:px-3 py-1 sm:py-1.5 uppercase rounded-xs">
                  {product.badge}
                </div>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-16 h-20 sm:w-20 sm:h-24 rounded overflow-hidden border transition-all flex-shrink-0 ${
                      selectedImage === idx
                        ? "border-[#D4AF67] ring-1 ring-[#D4AF67]"
                        : "border-[#1B1B1B] opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      width={80}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info & Actions */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF67] font-semibold">
                {product.categoryName}
              </span>
              <h1 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-wider text-[#F5F1E8] uppercase mt-1">
                {product.name}
              </h1>
            </div>

            {/* Pricing */}
            <div className="flex items-baseline gap-2.5 sm:gap-3 pb-3 sm:pb-4 border-b border-[#1B1B1B] flex-wrap">
              <span className="font-serif text-xl sm:text-2xl font-bold text-[#F5D78E] font-mono">
                ₹{product.price}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-xs sm:text-sm font-mono text-[#AAA39A] line-through">
                    ₹{product.originalPrice}
                  </span>
                  <span className="text-[10px] sm:text-xs font-semibold text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded">
                    Save ₹{product.originalPrice - product.price} (
                    {Math.round(
                      ((product.originalPrice - product.price) / product.originalPrice) * 100
                    )}
                    % OFF)
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-[#AAA39A] leading-relaxed">
              {product.description}
            </p>

            {/* Specs */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 p-2.5 sm:p-3 bg-[#141414] border border-[#1B1B1B] rounded-sm text-center">
              <div>
                <p className="text-[8px] sm:text-[9px] uppercase tracking-wider text-[#AAA39A]">Fabric</p>
                <p className="text-[10px] sm:text-[11px] font-semibold text-[#F5F1E8] truncate mt-0.5">
                  {product.gsm}
                </p>
              </div>
              <div className="border-x border-[#1B1B1B] px-1">
                <p className="text-[8px] sm:text-[9px] uppercase tracking-wider text-[#AAA39A]">Fit</p>
                <p className="text-[10px] sm:text-[11px] font-semibold text-[#F5F1E8] truncate mt-0.5">
                  {product.fit}
                </p>
              </div>
              <div>
                <p className="text-[8px] sm:text-[9px] uppercase tracking-wider text-[#AAA39A]">Stock</p>
                <p className="text-[10px] sm:text-[11px] font-semibold text-emerald-400 mt-0.5">
                  In Stock ({product.stockCount} left)
                </p>
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-[#F5F1E8]">
                  Select Size
                </span>
                <span className="text-[11px] text-[#D4AF67] underline">
                  Oversized Fit Guide
                </span>
              </div>
              <div className="flex gap-1.5 sm:gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setSelectedSize(s);
                      setSizeError("");
                    }}
                    className={`flex-1 py-2 sm:py-2.5 text-xs font-mono font-bold rounded-sm border transition-all ${
                      selectedSize === s
                        ? "border-[#D4AF67] bg-[#D4AF67] text-[#080808]"
                        : "border-[#1B1B1B] bg-[#141414] text-[#F5F1E8] hover:border-[#6F572E]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && <p className="text-xs text-rose-400">{sizeError}</p>}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F5F1E8]">
                Quantity:
              </span>
              <div className="flex items-center border border-[#6F572E]/50 rounded bg-[#141414]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-sm text-[#AAA39A] hover:text-[#D4AF67]"
                >
                  -
                </button>
                <span className="px-3 text-xs font-mono font-bold text-[#F5F1E8]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                  className="px-3 py-1 text-sm text-[#AAA39A] hover:text-[#D4AF67]"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2.5 sm:space-y-3 pt-2">
              <div className="flex gap-2.5 sm:gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3 sm:py-3.5 bg-[#D4AF67] hover:bg-[#F5D78E] text-[#080808] font-bold text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] rounded-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,103,0.25)]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO CART</span>
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`w-12 sm:w-14 rounded-sm border flex items-center justify-center transition-colors ${
                    isWishlisted
                      ? "border-[#D4AF67] bg-[#D4AF67]/10 text-[#D4AF67]"
                      : "border-[#6F572E]/50 bg-[#141414] text-[#AAA39A] hover:text-[#D4AF67]"
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${isWishlisted ? "fill-[#D4AF67]" : ""}`} />
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="w-full py-3 sm:py-3.5 bg-transparent border border-[#6F572E] hover:border-[#D4AF67] text-[#F5F1E8] hover:text-[#D4AF67] font-bold text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] rounded-sm transition-all duration-300"
              >
                BUY NOW (EXPRESS CHECKOUT)
              </button>
            </div>

            {/* Guarantees */}
            <div className="p-3.5 sm:p-4 bg-[#0E0E0E] border border-[#1B1B1B] rounded-sm space-y-2.5 sm:space-y-3 pt-3 sm:pt-4">
              <div className="flex items-center gap-2.5 text-xs text-[#AAA39A]">
                <Truck className="w-4 h-4 text-[#D4AF67] flex-shrink-0" />
                <span>Pan-India Delivery in 3-5 business days</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#AAA39A]">
                <ShieldCheck className="w-4 h-4 text-[#D4AF67] flex-shrink-0" />
                <span>100% Original Heavyweight French Terry Cotton</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#AAA39A]">
                <RotateCcw className="w-4 h-4 text-[#D4AF67] flex-shrink-0" />
                <span>7-Day Hassle-free Exchange for size issues</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-14 sm:mt-24 pt-8 sm:pt-12 border-t border-[#1B1B1B]">
            <h2 className="font-serif text-lg sm:text-2xl font-bold tracking-wider text-[#F5F1E8] uppercase mb-6 sm:mb-8">
              YOU MAY ALSO LIKE
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
