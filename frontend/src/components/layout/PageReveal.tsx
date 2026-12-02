"use client";

import React, { ReactNode, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

interface PageRevealProps {
  children: ReactNode;
}

// Refined cubic-bezier curve: smooth, natural upward glide that decelerates seamlessly into place
const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PageReveal({ children }: PageRevealProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [completedKey, setCompletedKey] = useState<string | null>(null);

  // Normalize root and home paths so initial redirect does not double-trigger
  const normalizedKey = pathname === "/" ? "/home" : pathname;
  const isCompleted = completedKey === normalizedKey;

  useEffect(() => {
    // If navigation does not target a hash anchor, ensure the new page begins at the top
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [normalizedKey]);

  if (shouldReduceMotion) {
    return <div className="w-full flex-1 flex flex-col">{children}</div>;
  }

  return (
    <motion.div
      key={normalizedKey}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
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
