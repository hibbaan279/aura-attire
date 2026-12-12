"use client";

import React, { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import { initialSiteSettings } from "@/data/mockData";

export const AnnouncementBar = () => {
  const [text, setText] = useState(initialSiteSettings.announcementText);
  const [active, setActive] = useState(initialSiteSettings.isAnnouncementActive);

  useEffect(() => {
    // Check local storage for admin edits before Supabase
    const timer = setTimeout(() => {
      const saved = localStorage.getItem("aura_site_settings");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.announcementText !== undefined) setText(parsed.announcementText);
          if (parsed.isAnnouncementActive !== undefined) setActive(parsed.isAnnouncementActive);
        } catch {
          // Ignore
        }
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  if (!active) return null;

  return (
    <div className="bg-[#141414] border-b border-[#6F572E]/40 text-[#D4AF67] py-1.5 sm:py-2 px-2 sm:px-4 text-[10px] sm:text-xs font-medium tracking-[0.14em] sm:tracking-[0.22em] uppercase text-center relative overflow-hidden transition-all duration-300">
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 max-w-7xl mx-auto px-1 sm:px-4">
        <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F5D78E] animate-pulse flex-shrink-0" />
        <span className="truncate">{text}</span>
        <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F5D78E] animate-pulse flex-shrink-0" />
      </div>
    </div>
  );
};

export default AnnouncementBar;
