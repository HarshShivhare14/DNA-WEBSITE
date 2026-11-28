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

      gsap.from(items, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [stagger]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
