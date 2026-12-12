"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShoppingBag,
  Heart,
  User,
  Search,
  Menu,
  X,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { AuraLogo } from "./AuraLogo";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import CartDrawer from "./CartDrawer";

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const { totalItems, setIsCartOpen } = useCart();
  const { totalWishlistItems } = useWishlist();
  const { user, profile, signOut } = useAuth();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop All", href: "/shop" },
    { name: "New Arrivals", href: "/shop?badge=NEW%20ARRIVAL" },
    { name: "Best Sellers", href: "/shop?badge=BEST%20SELLER" },
    { name: "Collections", href: "/shop" },
    { name: "About Us", href: "/#about" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#080808]/95 backdrop-blur-md border-b border-[#6F572E]/30 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
            {/* Mobile Navigation Toggle & Search */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-[#AAA39A] hover:text-[#D4AF67] p-2 -ml-1 focus:outline-none transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-[#AAA39A] hover:text-[#D4AF67] p-2 ml-0.5"
                aria-label="Search"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            {/* Brand Logo */}
            <div className="flex-1 flex justify-center lg:justify-start lg:flex-initial">
              <Link href="/" className="flex items-center">
                <AuraLogo size="md" />
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F5F1E8]/85 hover:text-[#D4AF67] transition-colors relative py-1 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#D4AF67] transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-1.5 sm:gap-4 md:gap-5">
              {/* Desktop Search Trigger */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="hidden lg:flex items-center text-[#AAA39A] hover:text-[#D4AF67] transition-colors p-1.5"
                aria-label="Search products"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist (visible on sm+) */}
              <Link
                href="/account/wishlist"
                className="hidden sm:flex text-[#AAA39A] hover:text-[#D4AF67] transition-colors p-1.5 relative"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {totalWishlistItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#D4AF67] text-[#080808] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {totalWishlistItems}
                  </span>
                )}
              </Link>

              {/* User Account (visible on md+) */}
              <div className="hidden md:block relative group">
                <Link
                  href={user ? "/account" : "/signin"}
                  className="text-[#AAA39A] hover:text-[#D4AF67] transition-colors p-1.5 flex items-center gap-1.5"
                  aria-label="Account"
                >
                  <User className="w-5 h-5" />
                  {profile && (
                    <span className="hidden xl:inline text-xs tracking-wider text-[#D4AF67] max-w-[80px] truncate">
                      {profile.fullName.split(" ")[0]}
                    </span>
                  )}
                </Link>
                {user && (
                  <div className="absolute right-0 mt-2 w-48 bg-[#141414] border border-[#6F572E]/50 rounded shadow-xl py-2 hidden group-hover:block transition-all z-50">
                    <div className="px-4 py-2 border-b border-[#1B1B1B]">
                      <p className="text-xs text-[#AAA39A]">Signed in as</p>
                      <p className="text-xs font-semibold text-[#F5F1E8] truncate">
                        {user.email}
                      </p>
                    </div>
                    <Link
                      href="/account"
                      className="block px-4 py-2 text-xs text-[#AAA39A] hover:text-[#D4AF67] hover:bg-[#1B1B1B]"
                    >
                      My Profile
                    </Link>
                    <Link
                      href="/account/orders"
                      className="block px-4 py-2 text-xs text-[#AAA39A] hover:text-[#D4AF67] hover:bg-[#1B1B1B]"
                    >
                      My Orders
                    </Link>
                    <button
                      onClick={() => signOut()}
                      className="w-full text-left flex items-center gap-2 px-4 py-2 text-xs text-red-400 hover:bg-[#1B1B1B]"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Sign Out
                    </button>
                  </div>
                )}
              </div>

              {/* Cart Drawer Trigger - Compact on mobile, button on tablet/desktop */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative bg-[#141414] border border-[#6F572E]/60 hover:border-[#D4AF67] text-[#D4AF67] hover:text-[#F5D78E] p-2 sm:px-3.5 sm:py-2 rounded-sm transition-all flex items-center gap-1.5 sm:gap-2"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="text-xs font-bold font-mono">{totalItems}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Search Drawer */}
        {searchOpen && (
          <div className="border-t border-[#6F572E]/30 bg-[#0E0E0E] py-3 sm:py-4 px-3 sm:px-8 animate-fadeIn">
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto relative flex items-center"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, oversized tees, exclusive drops..."
                className="w-full bg-[#141414] text-[#F5F1E8] placeholder-[#AAA39A]/60 px-4 sm:px-5 py-2.5 sm:py-3 pl-10 sm:pl-12 rounded border border-[#6F572E]/60 focus:border-[#D4AF67] focus:outline-none text-xs sm:text-sm tracking-wide"
                autoFocus
              />
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF67] absolute left-3 sm:left-4" />
              <button
                type="submit"
                className="absolute right-2 sm:right-3 bg-[#D4AF67] text-[#080808] text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-1.5 rounded uppercase tracking-wider hover:bg-[#F5D78E] transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Navigation Drawer with Overlay Backdrop */}
        {mobileMenuOpen && (
          <>
            <div
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 top-16 sm:top-20 bg-black/75 backdrop-blur-xs z-30 lg:hidden"
            />
            <div className="relative z-40 lg:hidden border-t border-[#6F572E]/30 bg-[#080808] px-5 sm:px-6 py-5 max-h-[calc(100vh-64px)] overflow-y-auto space-y-4">
              <div className="space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between text-xs sm:text-sm tracking-[0.2em] uppercase text-[#F5F1E8] hover:text-[#D4AF67] py-2.5 border-b border-[#1B1B1B]"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-[#6F572E]" />
                  </Link>
                ))}
              </div>

              <div className="pt-3 border-t border-[#6F572E]/40 flex flex-col gap-2.5">
                <Link
                  href={user ? "/account" : "/signin"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-xs sm:text-sm text-[#D4AF67] font-medium py-1"
                >
                  <User className="w-4 h-4" />
                  <span>{user ? `Account (${profile?.fullName || "Member"})` : "Sign In / Register"}</span>
                </Link>
                <Link
                  href="/account/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-xs sm:text-sm text-[#AAA39A] py-1"
                >
                  <Heart className="w-4 h-4 text-[#D4AF67]" />
                  <span>Wishlist ({totalWishlistItems})</span>
                </Link>
                <a
                  href="https://instagram.com/aura_attire9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between pt-2 text-xs text-[#D4AF67] border-t border-[#1B1B1B]"
                >
                  <span className="font-semibold">Instagram: @aura_attire9</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#6F572E]" />
                </a>
              </div>
            </div>
          </>
        )}
      </header>

      {/* Cart Drawer */}
      <CartDrawer />
    </>
  );
};

export default Navbar;
