'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface GsapScrollRevealProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

/**
 * Triggers smooth GSAP ScrollTrigger entrance animations on descendant `[data-scroll-item]` nodes.
 */
export function GsapScrollReveal({
  children,
  className,
  stagger = 0.08,
}: GsapScrollRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('[data-scroll-item]');
      if (items.length === 0) return;

      const isInitiallyVisible = el.getBoundingClientRect().top < window.innerHeight * 0.92;
      if (isInitiallyVisible) {
        gsap.from(items, {
          y: 12,
          duration: 0.45,
          stagger,
          ease: 'power2.out',
          clearProps: 'transform',
        });
        return;
      }

      gsap.from(items, {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
          once: true,
        },
      });
    }, el);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [stagger]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
