"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import AuraLogo from "@/components/AuraLogo";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const { signInWithEmail } = useAuth();
  const router = useRouter();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setMessage(null);

    const res = await signInWithEmail(email);
    setLoading(false);

    if (res.success) {
      if (email.trim().toLowerCase() === "hibbaan649@gmail.com") {
        setMessage({
          type: "success",
          text: "Welcome Admin! Redirecting to Aura Attire Administrator Studio...",
        });
        setTimeout(() => router.push("/hibbaandagga2102"), 1000);
      } else {
        setMessage({
          type: "success",
          text: res.message || "Signed in successfully. Redirecting to your account...",
        });
        setTimeout(() => router.push("/account"), 1000);
      }
    } else {
      setMessage({
        type: "error",
        text: res.message || "Sign in failed. Please try again.",
      });
    }
  };

  return (
    <div className="min-h-[85vh] bg-[#080808] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <AuraLogo size="lg" showText={false} />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-[#F5F1E8] uppercase">
            AURA ATTIRE ACCOUNT
          </h1>
          <p className="text-xs text-[#AAA39A]">
            Sign in to view your orders, manage wishlist, and track express shipments.
          </p>
        </div>

        {/* Regular Email Sign-In Form */}
        <div className="bg-[#0E0E0E] p-6 sm:p-8 border border-[#1B1B1B] rounded-sm space-y-5 shadow-2xl">
          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#F5F1E8] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-[#141414] border border-[#6F572E]/50 text-xs px-4 py-3 pl-10 rounded text-[#F5F1E8] placeholder-[#AAA39A]/50 focus:outline-none focus:border-[#D4AF67]"
                />
                <Mail className="w-4 h-4 text-[#AAA39A] absolute left-3.5 top-3.5" />
              </div>
            </div>

            {message && (
              <div
                className={`p-3 rounded text-xs flex items-center gap-2 ${
                  message.type === "success"
                    ? "bg-emerald-950/40 border border-emerald-800 text-emerald-300"
                    : "bg-rose-950/40 border border-rose-800 text-rose-300"
                }`}
              >
                {message.type === "success" && <CheckCircle2 className="w-4 h-4 flex-shrink-0" />}
                <span>{message.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#D4AF67] hover:bg-[#F5D78E] text-[#080808] font-bold text-xs uppercase tracking-[0.2em] rounded-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,103,0.25)] disabled:opacity-50"
            >
              <span>{loading ? "AUTHENTICATING..." : "CONTINUE WITH EMAIL"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center pt-2">
            <Link href="/" className="text-xs text-[#AAA39A] hover:text-[#D4AF67] transition-colors">
              Return to Aura Attire Store
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

