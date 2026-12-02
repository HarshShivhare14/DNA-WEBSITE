"use client";

import React, { ReactNode, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";

interface PageRevealProps {
  children: ReactNode;
}

const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PageReveal({ children }: PageRevealProps) {
  const pathname = usePathname();
  const lenis = useLenis();
  const shouldReduceMotion = useReducedMotion();
  const [completedKey, setCompletedKey] = useState<string | null>(null);

  const normalizedKey = pathname === "/" ? "/home" : pathname;
  const isCompleted = completedKey === normalizedKey;

  useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [normalizedKey, lenis]);

  if (shouldReduceMotion) {
    return <div className="w-full flex-1 flex flex-col">{children}</div>;
  }

  return (
    <motion.div
      key={normalizedKey}
      initial={{ opacity: 0.92, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.16,
        ease: REVEAL_EASE,
      }}
      onAnimationComplete={() => {
        setCompletedKey(normalizedKey);
      }}
      style={isCompleted ? { transform: "none" } : undefined}
      className="w-full flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  );
}
