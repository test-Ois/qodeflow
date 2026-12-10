"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { useRef, type ReactNode } from "react";

type SmoothScrollProps = {
  children: ReactNode;
};

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<LenisRef | null>(null);

  return (
    <ReactLenis
      root
      options={{
        anchors: true,
        smoothWheel: true,
        syncTouch: false,
      }}
      ref={lenisRef}
    >
      {children}
    </ReactLenis>
  );
}
