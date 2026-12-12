"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ArrowRight, ShoppingBag, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";

export const CartDrawer = () => {
  const { items, removeFromCart, updateQuantity, subtotal, isCartOpen, setIsCartOpen } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === "AURA10") {
      const discount = Math.round(subtotal * 0.1);
      setAppliedDiscount(discount);
      setCouponMsg("10% AURA discount applied!");
    } else if (couponCode.toUpperCase() === "FIRSTDROP") {
      setAppliedDiscount(200);
      setCouponMsg("₹200 FIRSTDROP applied!");
    } else {
      setCouponMsg("Invalid coupon code.");
    }
  };

  const shipping = subtotal > 1499 || items.length === 0 ? 0 : 99;
  const orderAfterDiscount = Math.max(0, subtotal - appliedDiscount);
  const isCodAvailable = orderAfterDiscount >= 1000;
  const finalTotal = Math.max(0, orderAfterDiscount + shipping);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-full sm:max-w-md bg-[#0D0D0D] border-l border-[#6F572E]/50 flex flex-col shadow-2xl h-full">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-[#1B1B1B] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#D4AF67]" />
              <h2 className="font-serif text-base sm:text-lg tracking-wider text-[#F5F1E8]">YOUR AURA BAG</h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-[#AAA39A] hover:text-[#D4AF67] transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 rounded-full border border-[#6F572E]/40 flex items-center justify-center text-[#D4AF67]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg text-[#F5F1E8]">Your bag is empty</h3>
                <p className="text-xs text-[#AAA39A] max-w-xs">
                  Discover our exclusive heavyweight drops and signature oversized fits.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-4 px-6 py-2.5 bg-[#D4AF67] text-[#080808] text-xs font-bold uppercase tracking-widest hover:bg-[#F5D78E] transition-colors rounded-sm"
                >
                  Explore Drops
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 bg-[#141414] border border-[#1B1B1B] rounded-sm group hover:border-[#6F572E]/40 transition-colors"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={96}
                    className="w-20 h-24 object-cover rounded bg-[#1B1B1B]"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-semibold text-[#F5F1E8] line-clamp-1">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#AAA39A] hover:text-red-400 p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="inline-block text-[11px] font-mono text-[#D4AF67] bg-[#080808] px-2 py-0.5 rounded border border-[#6F572E]/40 mt-1">
                        Size: {item.size}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#6F572E]/50 rounded bg-[#080808]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:text-[#D4AF67] text-[#AAA39A]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-mono text-[#F5F1E8]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:text-[#D4AF67] text-[#AAA39A]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-xs font-bold text-[#F5D78E] font-mono">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {items.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-[#1B1B1B] bg-[#0A0A0A] space-y-3 sm:space-y-4">
              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Coupon (e.g. AURA10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 bg-[#141414] border border-[#6F572E]/50 text-xs px-3 py-2 rounded text-[#F5F1E8] placeholder-[#AAA39A]/60 uppercase tracking-wider focus:outline-none focus:border-[#D4AF67]"
                />
                <button
                  type="submit"
                  className="bg-[#1B1B1B] border border-[#6F572E] text-[#D4AF67] text-xs font-semibold px-3 py-2 rounded hover:bg-[#D4AF67] hover:text-[#080808] transition-colors"
                >
                  Apply
                </button>
              </form>
              {couponMsg && (
                <p className={`text-[11px] ${appliedDiscount > 0 ? "text-emerald-400" : "text-rose-400"}`}>
                  {couponMsg}
                </p>
              )}

              {/* Subtotals */}
              <div className="space-y-1.5 text-xs text-[#AAA39A]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#F5F1E8] font-mono">₹{subtotal}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount</span>
                    <span className="font-mono">-₹{appliedDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Pan-India Shipping</span>
                  <span className="text-[#F5F1E8] font-mono">
                    {shipping === 0 ? "FREE" : `₹${shipping}`}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#1B1B1B] flex justify-between text-sm font-bold text-[#F5D78E]">
                  <span>Total Amount</span>
                  <span className="font-mono">₹{finalTotal}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#D4AF67] hover:bg-[#F5D78E] text-[#080808] font-bold text-xs uppercase tracking-[0.2em] rounded-sm transition-all duration-300 shadow-[0_0_15px_rgba(212,175,103,0.3)]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#AAA39A] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF67]" />
                <span>
                  {isCodAvailable
                    ? "100% Secure Checkout • Cash on Delivery Available"
                    : "100% Secure Checkout • COD Available on Orders ₹1,000+"}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
