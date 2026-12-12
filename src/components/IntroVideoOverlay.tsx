"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Volume2, SkipForward, Maximize2, Minimize2 } from "lucide-react";

const ADMIN_PATHS = ["/hibbaandagga2102", "/hibbaandagga", "/admin"];

export default function IntroVideoOverlay() {
  const pathname = usePathname();
  const isAdminRoute = ADMIN_PATHS.some((prefix) => pathname?.startsWith(prefix));

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [visible, setVisible] = useState(!isAdminRoute);
  const [fadingOut, setFadingOut] = useState(false);
  const [isCover, setIsCover] = useState(true);
  const [progress, setProgress] = useState(0);

  const dismissIntro = () => {
    setFadingOut(true);
    setTimeout(() => {
      setVisible(false);
    }, 650);
  };

  useEffect(() => {
    if (isAdminRoute || !visible) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const videoEl = videoRef.current;
    let cleanupInteractionListeners: (() => void) | undefined;

    if (videoEl) {
      videoEl.playsInline = true;
      videoEl.setAttribute("webkit-playsinline", "true");
      videoEl.defaultMuted = false;
      videoEl.muted = false;
      videoEl.volume = 1;

      const unmuteOnInteraction = () => {
        if (!videoRef.current) return;
        videoRef.current.defaultMuted = false;
        videoRef.current.muted = false;
        videoRef.current.volume = 1;
        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        }
        cleanupInteractionListeners?.();
      };

      const startPlayback = async () => {
        try {
          await videoEl.play();
        } catch {
          // If the browser blocks unmuted autoplay prior to user interaction,
          // start playing directly right away and restore sound on the first gesture.
          try {
            videoEl.muted = true;
            await videoEl.play();

            const events: (keyof WindowEventMap)[] = [
              "pointerdown",
              "mousedown",
              "touchstart",
              "touchend",
              "click",
              "keydown",
            ];
            events.forEach((evt) =>
              window.addEventListener(evt, unmuteOnInteraction, { once: true, passive: true })
            );
            cleanupInteractionListeners = () => {
              events.forEach((evt) =>
                window.removeEventListener(evt, unmuteOnInteraction)
              );
            };
          } catch {
            // Leave overlay responsive to Skip Intro if all autoplay is blocked
          }
        }
      };

      startPlayback();
    }

    return () => {
      cleanupInteractionListeners?.();
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isAdminRoute, visible]);

  if (isAdminRoute || !visible) {
    return null;
  }

  const enableSoundNow = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.defaultMuted = false;
    videoEl.muted = false;
    videoEl.volume = 1;
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    const videoEl = videoRef.current;
    if (!videoEl || !videoEl.duration) return;
    setProgress(Math.min(100, (videoEl.currentTime / videoEl.duration) * 100));
  };

  return (
    <div
      className={`fixed inset-0 w-screen h-dvh min-h-screen overflow-hidden z-[9999] bg-[#080808] flex items-center justify-center select-none transition-opacity duration-700 ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Aura Attire Intro Video"
    >
      <video
        ref={videoRef}
        src="/intro-video.mp4"
        autoPlay
        playsInline
        preload="auto"
        onEnded={dismissIntro}
        onError={dismissIntro}
        onTimeUpdate={handleTimeUpdate}
        className={`w-full h-full bg-[#080808] object-center transition-all duration-300 ${
          isCover ? "object-cover" : "object-contain"
        }`}
      />

      {/* Subtle bottom vignette for crisp mobile & desktop button contrast */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080808]/80 via-[#080808]/30 to-transparent pointer-events-none" />

      {/* Responsive Controls for PC & Mobile Safe Areas */}
      <div className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:bottom-8 inset-x-3 sm:inset-x-8 flex items-center justify-between gap-2 z-10">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={enableSoundNow}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 bg-[#080808]/80 backdrop-blur-md border border-[#6F572E]/70 hover:border-[#D4AF67] text-[#F5F1E8] hover:text-[#D4AF67] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider sm:tracking-widest rounded-sm transition-all min-h-[38px]"
            aria-label="Sound On"
          >
            <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF67]" />
            <span>Sound On</span>
          </button>

          <button
            type="button"
            onClick={() => setIsCover(!isCover)}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 bg-[#080808]/80 backdrop-blur-md border border-[#6F572E]/70 hover:border-[#D4AF67] text-[#AAA39A] hover:text-[#D4AF67] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider rounded-sm transition-all min-h-[38px]"
            aria-label={isCover ? "Fit entire video" : "Fill full screen"}
            title={isCover ? "Fit entire video" : "Fill full screen"}
          >
            {isCover ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-[#D4AF67]" />
                <span className="hidden xs:inline">Fit</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-[#D4AF67]" />
                <span className="hidden xs:inline">Fill</span>
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={dismissIntro}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 bg-[#080808]/85 backdrop-blur-md border border-[#D4AF67]/70 hover:bg-[#D4AF67] text-[#D4AF67] hover:text-[#080808] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] rounded-sm transition-all shadow-[0_0_20px_rgba(212,175,103,0.2)] min-h-[38px]"
        >
          <span>Skip Intro</span>
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Subtle Gold Progress Bar */}
      <div className="absolute bottom-0 inset-x-0 h-[3px] bg-[#1B1B1B]">
        <div
          className="h-full bg-gradient-to-r from-[#6F572E] via-[#D4AF67] to-[#F5D78E] transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
