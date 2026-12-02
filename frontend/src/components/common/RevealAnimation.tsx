"use client";

import React, { ReactNode } from "react";
import { motion, useReducedMotion, Variants, Transition } from "framer-motion";

export const DIGI_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const digiTransition = (duration = 0.8, delay = 0): Transition => ({
  duration,
  delay,
  ease: DIGI_EASE,
});

export const digiHeadingVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: (custom = {}) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: custom.duration ?? 0.8,
      delay: custom.delay ?? 0,
      ease: DIGI_EASE,
    },
  }),
};

export const digiDescVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (custom = {}) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: custom.duration ?? 0.7,
      delay: custom.delay ?? 0.18,
      ease: DIGI_EASE,
    },
  }),
};

export const digiImageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  visible: (custom = {}) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: custom.duration ?? 0.95,
      delay: custom.delay ?? 0.1,
      ease: DIGI_EASE,
    },
  }),
};

export const digiCardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom = {}) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: custom.duration ?? 0.75,
      delay: custom.delay ?? 0,
      ease: DIGI_EASE,
    },
  }),
};

export const digiStaggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  as?: "div" | "h1" | "h2" | "h3" | "h4" | "p" | "span";
  once?: boolean;
}

export function RevealHeading({
  children,
  className = "",
  delay = 0,
  duration = 0.8,
  as = "h2",
  once = true,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as];

  if (shouldReduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Component
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-50px" }}
      transition={{ duration, delay, ease: DIGI_EASE }}
      className={className}
    >
      {children}
    </Component>
  );
}

export function RevealDescription({
  children,
  className = "",
  delay = 0.18,
  duration = 0.7,
  as = "p",
  once = true,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as];

  if (shouldReduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Component
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-50px" }}
      transition={{ duration, delay, ease: DIGI_EASE }}
      className={className}
    >
      {children}
    </Component>
  );
}

export function RevealEyebrow({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  once = true,
}: Omit<RevealProps, "as">) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-50px" }}
      transition={{ duration, delay, ease: DIGI_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealImage({
  children,
  className = "",
  delay = 0.1,
  duration = 0.95,
  once = true,
}: Omit<RevealProps, "as">) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration, delay, ease: DIGI_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
