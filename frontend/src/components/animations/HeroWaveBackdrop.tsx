'use client';

import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';

export function HeroWaveBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null);
  const rawId = useId();
  const safeId = rawId.replace(/:/g, '');
  const waveAId = `wave-a-${safeId}`;
  const waveBId = `wave-b-${safeId}`;
  const strokeId = `wave-s-${safeId}`;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to('[data-wave-layer="one"]', {
        xPercent: 4,
        yPercent: -3,
        rotation: 1.2,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('[data-wave-layer="two"]', {
        xPercent: -4,
        yPercent: 3,
        rotation: -1.4,
        duration: 13,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('[data-wave-orb="left"]', {
        x: 36,
        y: 22,
        scale: 1.06,
        duration: 11,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('[data-wave-orb="right"]', {
        x: -32,
        y: -24,
        scale: 1.08,
        duration: 14,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Luminous Silk Radial Glows */}
      <div
        data-wave-orb="left"
        className="absolute -left-24 -top-28 h-[460px] w-[540px] rounded-full bg-[#3B82F6]/22 blur-[110px] will-change-transform"
      />
      <div
        data-wave-orb="right"
        className="absolute -right-20 top-6 h-[420px] w-[480px] rounded-full bg-[#00C8FF]/18 blur-[120px] will-change-transform"
      />
      <div className="absolute -bottom-24 left-1/3 h-[340px] w-[520px] rounded-full bg-[#155EEF]/12 blur-[110px]" />

      {/* Flowing Layered Silk Ribbons */}
      <svg
        data-wave-layer="one"
        viewBox="0 0 1440 620"
        preserveAspectRatio="none"
        className="absolute -inset-x-[6%] top-0 h-full w-[112%] opacity-80 will-change-transform"
      >
        <defs>
          <linearGradient id={waveAId} x1="0%" y1="15%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#155EEF" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#00C8FF" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id={waveBId} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.18" />
            <stop offset="55%" stopColor="#93C5FD" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path
          d="M-80,470 C240,360 440,560 760,360 C1080,160 1240,260 1520,120 L1520,620 L-80,620 Z"
          fill={`url(#${waveAId})`}
        />
        <path
          d="M-80,520 C220,280 510,510 830,300 C1120,110 1320,210 1520,70 L1520,310 C1280,390 1050,240 780,430 C490,625 200,450 -80,580 Z"
          fill={`url(#${waveBId})`}
        />
      </svg>

      <svg
        data-wave-layer="two"
        viewBox="0 0 1440 620"
        preserveAspectRatio="none"
        className="absolute -inset-x-[6%] top-0 h-full w-[112%] opacity-70 will-change-transform"
      >
        <defs>
          <linearGradient id={strokeId} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#155EEF" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#00C8FF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#155EEF" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <path
          d="M-80,430 C260,310 490,520 820,320 C1110,145 1290,230 1520,95"
          fill="none"
          stroke={`url(#${strokeId})`}
          strokeWidth="2.5"
        />
        <path
          d="M-80,490 C280,360 520,565 860,355 C1150,175 1330,275 1520,155"
          fill="none"
          stroke={`url(#${strokeId})`}
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
      </svg>
    </div>
  );
}
