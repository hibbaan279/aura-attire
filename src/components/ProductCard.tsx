"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: product.sizes[0] || "M",
      quantity: 1,
    });
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="group relative bg-[#141414] border border-[#1B1B1B] hover:border-[#6F572E] rounded-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_4px_25px_rgba(212,175,103,0.12)]">
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#0D0D0D]">
        <Link href={`/product/${product.slug}`} className="relative block w-full h-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-[#080808]/90 border border-[#6F572E] text-[#D4AF67] text-[8px] sm:text-[9px] font-bold tracking-[0.16em] sm:tracking-[0.2em] px-2 sm:px-2.5 py-0.5 sm:py-1 uppercase rounded-xs">
            {product.badge}
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#080808]/80 backdrop-blur-sm border border-[#6F572E]/40 flex items-center justify-center text-[#AAA39A] hover:text-[#D4AF67] transition-colors"
        >
          <Heart
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
              isWishlisted ? "fill-[#D4AF67] text-[#D4AF67]" : ""
            }`}
          />
        </button>

        {/* Desktop Quick actions hover overlay */}
        <div className="hidden lg:flex absolute inset-x-3 bottom-3 gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleQuickAdd}
            className="flex-1 bg-[#D4AF67] hover:bg-[#F5D78E] text-[#080808] text-xs font-bold py-2.5 px-3 uppercase tracking-wider rounded-xs flex items-center justify-center gap-1.5 transition-colors shadow-lg"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Quick Add ({product.sizes[0] || "M"})</span>
          </button>
          <Link
            href={`/product/${product.slug}`}
            className="w-10 bg-[#080808]/90 border border-[#6F572E] hover:border-[#D4AF67] text-[#D4AF67] flex items-center justify-center rounded-xs transition-colors"
            aria-label="View product details"
          >
            <Eye className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Details */}
      <div className="p-2.5 sm:p-4 flex flex-col flex-1 justify-between space-y-2 sm:space-y-3">
        <div>
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#AAA39A]">
            {product.categoryName}
          </span>
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif text-xs sm:text-sm font-medium text-[#F5F1E8] hover:text-[#D4AF67] transition-colors line-clamp-1 mt-0.5">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Available sizes pills - hidden on narrow screens if too many, or compact */}
        <div className="hidden xs:flex items-center gap-1 sm:gap-1.5 flex-wrap">
          <span className="text-[9px] sm:text-[10px] text-[#AAA39A]">Sizes:</span>
          {product.sizes.map((s) => (
            <span
              key={s}
              className="text-[8px] sm:text-[9px] font-mono border border-[#1B1B1B] text-[#AAA39A] px-1 sm:px-1.5 py-0.5 rounded-xs"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Price & Mobile Quick Add */}
        <div className="flex items-center justify-between pt-1 border-t border-[#1B1B1B] gap-1">
          <div className="flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
            <span className="text-xs sm:text-sm font-bold font-mono text-[#F5D78E]">
              ₹{product.price}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[10px] sm:text-xs font-mono text-[#AAA39A] line-through">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          {/* Quick-add button on mobile & discount pill */}
          <div className="flex items-center gap-1.5">
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="hidden sm:inline text-[9px] sm:text-[10px] font-semibold text-emerald-400">
                {Math.round(
                  ((product.originalPrice - product.price) / product.originalPrice) * 100
                )}
                % OFF
              </span>
            )}
            <button
              onClick={handleQuickAdd}
              aria-label={`Add ${product.name} to bag`}
              className="lg:hidden p-1.5 bg-[#1B1B1B] border border-[#6F572E]/60 text-[#D4AF67] rounded hover:bg-[#D4AF67] hover:text-[#080808] transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
