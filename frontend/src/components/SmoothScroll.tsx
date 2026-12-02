"use client";

import { ReactLenis } from "lenis/react";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.14, duration: 0.85, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
