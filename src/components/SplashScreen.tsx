"use client";

import { useEffect, useRef, useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [entered, setEntered] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setVisible(true);
    setFading(false);
    setEntered(false);
    setProgress(0);

    const enterTimer = setTimeout(() => setEntered(true), 50);

    let currentProgress = 0;
    let isVideoReady = false;
    let isSimDone = false;

    // Listen for Hero video readiness event
    const handleVideoReady = () => {
      isVideoReady = true;
    };
    window.addEventListener("hero-video-ready", handleVideoReady);

    // If hero video was already ready before this mounted
    if ((window as any).__HERO_VIDEO_READY) {
      isVideoReady = true;
    }

    const start = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      // Smoothly advance progress up to 90% over 1.2s, waiting for video
      const targetMin = Math.min(90, (elapsed / 1200) * 90);

      // If video is ready (or after a safety fallback of 3.5s), ramp to 100%
      if (isVideoReady || elapsed > 3500) {
        currentProgress = Math.min(100, currentProgress + 3);
      } else {
        currentProgress = Math.min(targetMin, currentProgress + 1.5);
      }

      setProgress(currentProgress);

      if (currentProgress < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setFading(true);
        setTimeout(() => setVisible(false), 700); // Allow exit transition to complete
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      clearTimeout(enterTimer);
      cancelAnimationFrame(frame);
      window.removeEventListener("hero-video-ready", handleVideoReady);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background text-foreground transition-all duration-700 ease-in-out ${
        fading
          ? "opacity-0 scale-98 -translate-y-4 pointer-events-none"
          : "opacity-100 scale-100 translate-y-0"
      }`}
    >
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-green-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <span
        className={`relative flex items-center justify-center px-6 py-5 transition-all duration-1000 ease-out ${
          entered ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-12 opacity-0"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-black.png" alt="PABT Foundation" className="h-14 sm:h-16 w-auto dark:hidden" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-white.png" alt="PABT Foundation" className="hidden h-14 sm:h-16 w-auto dark:block" />
        <span className="absolute -inset-2 rounded-full border-2 border-green-500/30 animate-ping" style={{ animationDuration: "1.8s" }} />
        <span className="absolute -inset-4 rounded-full border border-green-500/15 animate-pulse" />
      </span>

      <div
        className={`mt-10 w-64 sm:w-72 transition-all duration-1000 delay-400 ${
          entered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <div className="h-1.5 w-full rounded-full bg-gray-150 dark:bg-gray-800/80 overflow-hidden shadow-inner">
          <div
            className="h-full rounded-full bg-gradient-to-r from-green-500 via-emerald-500 to-teal-400 transition-[width] duration-100 ease-linear shadow-lg"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-3 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-gray-500 dark:text-gray-400">
          <span className="font-semibold text-[10px]">Planting a Billion Trees</span>
          <span className="font-bold text-[11px]">{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
}
