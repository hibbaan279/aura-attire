import React from "react";
import Image from "next/image";

interface AuraLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
}

export const AuraLogo: React.FC<AuraLogoProps> = ({
  className = "",
  size = "md",
  showText = true,
}) => {
  const sizeMap = {
    sm: "w-7 h-7 sm:w-8 sm:h-8",
    md: "w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11",
    lg: "w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16",
    xl: "w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24",
  };

  return (
    <div className={`flex items-center gap-2 sm:gap-3 cursor-pointer group select-none ${className}`}>
      {/* Official Aura Attire Emblem */}
      <div className={`relative flex items-center justify-center flex-shrink-0 ${sizeMap[size]}`}>
        <Image
          src="/logo-circle.png"
          alt="Aura Attire Logo"
          fill
          sizes="96px"
          className="object-contain rounded-full drop-shadow-[0_2px_10px_rgba(212,175,103,0.35)] group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {showText && (
        <div className="flex flex-col tracking-wider">
          <div className="font-serif text-sm sm:text-base md:text-xl font-bold tracking-[0.16em] sm:tracking-[0.22em] text-[#F5F1E8] group-hover:text-[#F5D78E] transition-colors leading-none flex items-center gap-1 sm:gap-1.5 whitespace-nowrap">
            <span>AURA</span>
            <span className="text-[#D4AF67]">ATTIRE</span>
          </div>
          <span className="text-[7px] sm:text-[8px] md:text-[8.5px] uppercase tracking-[0.22em] sm:tracking-[0.34em] text-[#D4AF67] font-medium mt-0.5 sm:mt-1 whitespace-nowrap">
            WEAR YOUR AURA
          </span>
        </div>
      )}
    </div>
  );
};

export const CircularSticker: React.FC<{ size?: number; className?: string }> = ({
  size = 120,
  className = "",
}) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-full border border-[#D4AF67]/40 bg-[#080808]/90 backdrop-blur-md p-1.5 flex flex-col items-center justify-center text-center shadow-[0_0_25px_rgba(212,175,103,0.25)] relative overflow-hidden group ${className}`}
    >
      <div className="absolute inset-0.5 rounded-full border border-dashed border-[#6F572E]/50 animate-spin-slow pointer-events-none"></div>
      <Image
        src="/logo-circle.png"
        alt="Aura Attire Official Emblem"
        fill
        sizes="140px"
        className="object-contain rounded-full relative z-10 p-1.5 drop-shadow-[0_0_12px_rgba(212,175,103,0.4)] group-hover:scale-105 transition-transform duration-500"
      />
    </div>
  );
};

export default AuraLogo;
