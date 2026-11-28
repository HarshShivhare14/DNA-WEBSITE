'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';

interface GsapHeroAccentProps {
  children: ReactNode;
  className?: string;
}

export function GsapHeroAccent({ children, className }: GsapHeroAccentProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-gsap-stagger]', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function GsapAmbientOrbs({ className }: { className?: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to('[data-ambient-orb="primary"]', {
        x: 24,
        y: 18,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('[data-ambient-orb="secondary"]', {
        x: -22,
        y: -16,
        duration: 11,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`}
    >
      <div
        data-ambient-orb="primary"
        className="absolute -top-36 left-1/5 h-[420px] w-[420px] rounded-full bg-royal/22 blur-[120px] will-change-transform"
      />
      <div
        data-ambient-orb="secondary"
        className="absolute right-8 top-12 h-80 w-80 rounded-full bg-cyan/14 blur-[110px] will-change-transform"
      />
    </div>
  );
}
