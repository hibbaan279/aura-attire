"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { User, Session } from "@supabase/supabase-js";

export const ADMIN_EMAILS = ["hibbaan649@gmail.com"];

export const isUserAdmin = (email?: string | null): boolean => {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.trim().toLowerCase());
};

export interface CustomerProfile {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  isAdmin?: boolean;
}

interface AuthContextType {
  user: User | null;
  profile: CustomerProfile | null;
  session: Session | null;
  isLoading: boolean;
  isSupabaseConnected: boolean;
  signInWithEmail: (email: string) => Promise<{ success: boolean; message?: string }>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProfile = async (userId: string, email: string) => {
    const adminStatus = isUserAdmin(email);
    if (!supabase) {
      setProfile({
        id: userId,
        email: email,
        fullName: email.split("@")[0].toUpperCase(),
        isAdmin: adminStatus,
      });
      return;
    }
    try {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (data) {
        setProfile({
          id: data.id,
          email: data.email || email,
          fullName: data.full_name || email.split("@")[0],
          phone: data.phone || "",
          isAdmin: data.is_admin || adminStatus,
        });
      } else {
        setProfile({
          id: userId,
          email: email,
          fullName: email.split("@")[0],
          isAdmin: adminStatus,
        });
      }
    } catch {
      setProfile({
        id: userId,
        email: email,
        fullName: email.split("@")[0],
        isAdmin: adminStatus,
      });
    }
  };

  useEffect(() => {
    // 1. Check local session storage first
    const timer = setTimeout(() => {
      try {
        const stored = localStorage.getItem("aura_guest_session");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.user?.email && isUserAdmin(parsed.user.email)) {
            parsed.profile = { ...parsed.profile, isAdmin: true };
          }
          setUser(parsed.user);
          setProfile(parsed.profile);
        }
      } catch {
        // Ignore
      }
      setIsLoading(false);
    }, 0);

    // 2. If Supabase is configured with active keys, connect to Supabase Auth
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          setSession(session);
          setUser(session.user);
          fetchProfile(session.user.id, session.user.email || "");
        }
        setIsLoading(false);
      });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          fetchProfile(session.user.id, session.user.email || "");
        } else {
          // If signed out from Supabase, remove local fallback too
          const stored = localStorage.getItem("aura_guest_session");
          if (!stored) setProfile(null);
        }
        setIsLoading(false);
      });

      return () => {
        clearTimeout(timer);
        subscription.unsubscribe();
      };
    } else {
      return () => clearTimeout(timer);
    }
  }, []);

  // One-click / Magic Email Sign-In
  const signInWithEmail = async (email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      return { success: false, message: "Please enter a valid email address." };
    }

    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.auth.signInWithOtp({
          email: cleanEmail,
          options: {
            emailRedirectTo: typeof window !== "undefined" ? `${window.location.origin}/account` : undefined,
          },
        });
        if (error) throw error;
        return {
          success: true,
          message: "A secure sign-in magic link has been sent to your email.",
        };
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to send magic link.";
        return { success: false, message };
      }
    } else {
      // Instant seamless local sign-in when Supabase keys are pending
      const adminStatus = isUserAdmin(cleanEmail);
      const mockUser = {
        id: "usr_" + Date.now(),
        email: cleanEmail,
        created_at: new Date().toISOString(),
        app_metadata: {},
        user_metadata: {},
        aud: "authenticated",
      } as unknown as User;
      const mockProfile: CustomerProfile = {
        id: mockUser.id,
        email: cleanEmail,
        fullName: cleanEmail.split("@")[0].toUpperCase(),
        isAdmin: adminStatus,
      };
      localStorage.setItem(
        "aura_guest_session",
        JSON.stringify({ user: mockUser, profile: mockProfile })
      );
      setUser(mockUser);
      setProfile(mockProfile);
      return { success: true };
    }
  };

  // Google OAuth Sign-In
  const signInWithGoogle = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: typeof window !== "undefined" ? `${window.location.origin}/account` : undefined,
        },
      });
    } else {
      // Seamless simulation for development/testing
      const mockUser = {
        id: "usr_google_" + Date.now(),
        email: "google.member@auraattire.com",
        created_at: new Date().toISOString(),
        app_metadata: {},
        user_metadata: {},
        aud: "authenticated",
      } as unknown as User;
      const mockProfile: CustomerProfile = {
        id: mockUser.id,
        email: "google.member@auraattire.com",
        fullName: "Aura Google Member",
      };
      localStorage.setItem(
        "aura_guest_session",
        JSON.stringify({ user: mockUser, profile: mockProfile })
      );
      setUser(mockUser);
      setProfile(mockProfile);
    }
  };

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem("aura_guest_session");
    setUser(null);
    setSession(null);
    setProfile(null);
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.id, user.email || "");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        session,
        isLoading,
        isSupabaseConnected: isSupabaseConfigured,
        signInWithEmail,
        signInWithGoogle,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
