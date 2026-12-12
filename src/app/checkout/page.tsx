"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, Lock } from "lucide-react";
import { useCart } from "@/context/CartContext";

const COD_MIN_ORDER = 1000;

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const shippingFee = subtotal > 1999 || subtotal === 0 ? 0 : 99;
  const discount = 0;
  const total = subtotal + shippingFee - discount;
  const isCodAvailable = subtotal >= COD_MIN_ORDER;
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "cod",
  });
  const activePaymentMethod = isCodAvailable ? formData.paymentMethod : "online";
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [confirmedPaymentMethod, setConfirmedPaymentMethod] = useState<"cod" | "online">("online");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const methodToUse = isCodAvailable && activePaymentMethod === "cod" ? "cod" : "online";
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOrderId(`#AA-${Date.now().toString().slice(-6)}`);
      setConfirmedPaymentMethod(methodToUse);
      setOrderComplete(true);
      clearCart();
    }, 1200);
  };

  if (orderComplete) {
    return (
      <div className="min-h-[80vh] bg-[#080808] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#0E0E0E] border border-[#6F572E] rounded-sm p-6 sm:p-8 text-center space-y-4 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-[#D4AF67]/10 border border-[#D4AF67] flex items-center justify-center text-[#D4AF67] mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl font-bold tracking-wider text-[#F5F1E8] uppercase">
            ORDER CONFIRMED
          </h2>
          <p className="text-xs text-[#AAA39A] leading-relaxed">
            Thank you for wearing your aura. Your order has been placed successfully and our logistics team has begun preparing your premium streetwear pieces.
          </p>
          <div className="p-3 bg-[#141414] border border-[#1B1B1B] rounded text-xs space-y-1 text-left">
            <p className="text-[#AAA39A]">Order ID: <span className="font-mono text-[#F5F1E8]">{orderId || "#AA-ORDER"}</span></p>
            <p className="text-[#AAA39A]">
              Payment: <span className="text-[#F5F1E8]">{confirmedPaymentMethod === "cod" ? "Cash on Delivery" : "UPI / Cards / NetBanking"}</span>
            </p>
            <p className="text-[#AAA39A]">Delivery: <span className="text-[#D4AF67]">Express Pan-India (3-5 Days)</span></p>
            <p className="text-[#AAA39A]">Updates: <span className="text-[#F5F1E8]">Sent via SMS & WhatsApp</span></p>
          </div>
          <Link
            href="/shop"
            className="inline-block w-full py-3 bg-[#D4AF67] hover:bg-[#F5D78E] text-[#080808] font-bold text-xs uppercase tracking-widest rounded-sm transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[75vh] bg-[#080808] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#0E0E0E] border border-[#1B1B1B] rounded-sm p-8 text-center space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#F5F1E8] uppercase">Your bag is empty</h2>
          <p className="text-xs text-[#AAA39A]">Add items to your bag before proceeding to checkout.</p>
          <Link
            href="/shop"
            className="inline-block px-6 py-3 bg-[#D4AF67] text-[#080808] text-xs font-bold uppercase tracking-widest rounded-sm"
          >
            Shop Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] bg-[#080808] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/shop" className="text-xs text-[#AAA39A] hover:text-[#D4AF67] flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Shopping</span>
          </Link>
          <div className="flex items-center gap-1 text-[11px] text-[#D4AF67]">
            <Lock className="w-3.5 h-3.5" />
            <span className="uppercase tracking-wider">256-Bit SSL Encrypted</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Shipping Form */}
          <div className="lg:col-span-7 bg-[#0E0E0E] border border-[#1B1B1B] rounded-sm p-6 sm:p-8 space-y-5">
            <div className="border-b border-[#1B1B1B] pb-3">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF67] font-semibold">
                STEP 1 OF 2
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#F5F1E8] uppercase mt-0.5">
                DELIVERY DETAILS
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter recipient name"
                    className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3.5 py-2.5 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3.5 py-2.5 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="order-updates@example.com"
                  className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3.5 py-2.5 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                  Street Address / Flat / Floor *
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Apartment, building, street name"
                  className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3.5 py-2.5 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Mumbai"
                    className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3.5 py-2.5 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    placeholder="e.g. Maharashtra"
                    className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3.5 py-2.5 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#AAA39A] mb-1">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    placeholder="e.g. 400001"
                    className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-3.5 py-2.5 rounded text-[#F5F1E8] focus:border-[#D4AF67] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#1B1B1B] space-y-3">
                <label className="block text-xs uppercase tracking-wider text-[#AAA39A]">
                  Payment Method
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={!isCodAvailable}
                    onClick={() => {
                      if (isCodAvailable) {
                        setFormData({ ...formData, paymentMethod: "cod" });
                      }
                    }}
                    className={`p-3 rounded border text-xs font-bold uppercase tracking-wider text-left transition-all ${
                      !isCodAvailable
                        ? "border-[#1B1B1B] bg-[#0A0A0A] text-[#AAA39A]/40 cursor-not-allowed opacity-60"
                        : activePaymentMethod === "cod"
                          ? "border-[#D4AF67] bg-[#141414] text-[#D4AF67]"
                          : "border-[#1B1B1B] bg-[#080808] text-[#AAA39A]"
                    }`}
                  >
                    <span className="block">Cash on Delivery</span>
                    {!isCodAvailable && (
                      <span className="block text-[10px] font-normal normal-case tracking-normal text-[#AAA39A]/70 mt-0.5">
                        Unavailable for orders below ₹{COD_MIN_ORDER.toLocaleString("en-IN")}
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: "online" })}
                    className={`p-3 rounded border text-xs font-bold uppercase tracking-wider text-left transition-all ${
                      activePaymentMethod === "online"
                        ? "border-[#D4AF67] bg-[#141414] text-[#D4AF67]"
                        : "border-[#1B1B1B] bg-[#080808] text-[#AAA39A]"
                    }`}
                  >
                    UPI / Cards / NetBanking
                  </button>
                </div>
                {!isCodAvailable && (
                  <p className="text-[11px] text-[#D4AF67]/90 bg-[#141414] border border-[#6F572E]/40 rounded px-3 py-2">
                    Cash on Delivery is only available on orders of ₹{COD_MIN_ORDER.toLocaleString("en-IN")} or more. Add ₹{(COD_MIN_ORDER - subtotal).toLocaleString("en-IN")} more to unlock COD, or pay online via UPI / Cards / NetBanking.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#D4AF67] hover:bg-[#F5D78E] text-[#080808] font-bold text-xs uppercase tracking-[0.2em] rounded-sm transition-all shadow-[0_0_20px_rgba(212,175,103,0.3)] disabled:opacity-50 mt-4"
              >
                {loading ? "PROCESSING ORDER..." : `PLACE ORDER • ₹${total.toLocaleString("en-IN")}`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5 bg-[#0E0E0E] border border-[#1B1B1B] rounded-sm p-6 sm:p-8 space-y-5 h-fit">
            <h3 className="font-serif text-base font-bold tracking-wider text-[#F5F1E8] uppercase border-b border-[#1B1B1B] pb-3">
              BAG SUMMARY ({items.length})
            </h3>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}`} className="flex items-center gap-3 py-2 border-b border-[#141414]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={56}
                    height={64}
                    className="w-14 h-16 object-cover rounded bg-[#080808] border border-[#1B1B1B]"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-[#F5F1E8] truncate">{item.name}</h4>
                    <p className="text-[11px] text-[#AAA39A]">Size: {item.size} • Qty: {item.quantity}</p>
                    <p className="text-xs font-mono font-semibold text-[#D4AF67]">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[#1B1B1B] pt-4 text-xs">
              <div className="flex justify-between text-[#AAA39A]">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-[#AAA39A]">
                <span>Pan-India Shipping</span>
                <span className={shippingFee === 0 ? "text-emerald-400" : ""}>
                  {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount</span>
                  <span>-₹{discount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-[#F5F1E8] border-t border-[#1B1B1B] pt-3">
                <span className="font-serif uppercase">Total Amount</span>
                <span className="font-mono text-[#D4AF67]">₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
