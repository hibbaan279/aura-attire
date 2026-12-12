"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, ShoppingBag, Heart, LogOut, ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import AuraLogo from "@/components/AuraLogo";

export default function AccountPage() {
  const { user, profile, signOut, isLoading } = useAuth();
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="min-h-[70vh] bg-[#080808] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#D4AF67] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-[#080808] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#0E0E0E] border border-[#6F572E]/50 rounded-sm p-6 sm:p-8 text-center space-y-4">
          <AuraLogo size="md" showText={false} className="justify-center" />
          <h2 className="font-serif text-2xl font-bold tracking-wider text-[#F5F1E8] uppercase">
            Aura Attire Account
          </h2>
          <p className="text-xs text-[#AAA39A]">
            Please sign in to view your profile, order history, and access administrator tools.
          </p>
          <Link
            href="/signin"
            className="inline-block w-full py-3 bg-[#D4AF67] hover:bg-[#F5D78E] text-[#080808] font-bold text-xs uppercase tracking-widest rounded-sm transition-all"
          >
            Sign In with Email
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-[#080808] py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Profile Card */}
        <div className="bg-[#0E0E0E] border border-[#6F572E]/50 rounded-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1B1B1B] pb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full border border-[#D4AF67] bg-[#141414] flex items-center justify-center text-[#D4AF67]">
                <User className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-serif text-lg sm:text-xl font-bold text-[#F5F1E8]">
                    {profile?.fullName || user.email?.split("@")[0]}
                  </h1>
                </div>
                <p className="text-xs text-[#AAA39A]">{user.email}</p>
              </div>
            </div>

            <button
              onClick={() => {
                signOut();
                router.push("/");
              }}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#1B1B1B] hover:border-red-900 text-xs text-red-400 rounded-sm transition-colors self-start sm:self-auto"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Nav Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <Link
              href="/account/orders"
              className="p-4 bg-[#141414] border border-[#1B1B1B] hover:border-[#6F572E] rounded-sm flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-[#6F572E] bg-[#080808] flex items-center justify-center text-[#D4AF67]">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold text-[#F5F1E8] group-hover:text-[#D4AF67] transition-colors">
                    My Orders
                  </h3>
                  <p className="text-[11px] text-[#AAA39A]">View order status & pan-India tracking</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#6F572E] group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/account/wishlist"
              className="p-4 bg-[#141414] border border-[#1B1B1B] hover:border-[#6F572E] rounded-sm flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-[#6F572E] bg-[#080808] flex items-center justify-center text-[#D4AF67]">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold text-[#F5F1E8] group-hover:text-[#D4AF67] transition-colors">
                    Wishlist
                  </h3>
                  <p className="text-[11px] text-[#AAA39A]">Saved tees and signature drops</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#6F572E] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

