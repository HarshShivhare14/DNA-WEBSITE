"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export interface HeroVideoBackgroundProps {
  className?: string;
  overlayClassName?: string;
  bottomFade?: boolean;
  bottomFadeClassName?: string;
  videoScale?: string;
}

export default function HeroVideoBackground({
  className = "absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0",
  overlayClassName = "absolute inset-0 bg-white/10 sm:bg-white/5 pointer-events-none",
  bottomFade = true,
  bottomFadeClassName = "absolute inset-x-0 bottom-0 h-32 sm:h-40 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none",
  videoScale = "scale-[1.01]",
}: HeroVideoBackgroundProps) {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldReduceMotion) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay policy fallback: muted autoplay is supported by modern browsers
      });
    }
  }, [shouldReduceMotion]);

  return (
    <div
      className={`${className} bg-gradient-to-br from-[#DAE6FF] via-[#F2F6FF] to-[#FFF4EC]`}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        controls={false}
        className={`w-full h-full object-cover object-center ${videoScale}`}
      >
        {/* Local static asset for zero latency and offline resilience */}
        <source src="/videos/hero-fluid-bg.mp4" type="video/mp4" />
        {/* Remote CDN fallback */}
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260815_034306_165449ef-7d2e-4e81-850f-1939c5cb442d.mp4"
          type="video/mp4"
        />
      </video>

      {/* Subtle translucent overlay for optimal dark navy text contrast */}
      {overlayClassName && <div className={overlayClassName} />}

      {/* Smooth Bottom Blending Transition to adjacent page content */}
      {bottomFade && <div className={bottomFadeClassName} />}
    </div>
  );
}
