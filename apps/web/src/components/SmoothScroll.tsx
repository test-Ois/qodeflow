"use client";

import { cancelFrame, frame } from "motion";
import { ReactLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef, type ReactNode } from "react";

type SmoothScrollProps = {
  children: ReactNode;
};

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<LenisRef | null>(null);

  useEffect(() => {
    const update = ({ timestamp }: { timestamp: number }) => {
      lenisRef.current?.lenis?.raf(timestamp);
    };

    frame.setup(update, true);

    return () => {
      cancelFrame(update);
      lenisRef.current?.lenis?.destroy();
    };
  }, []);

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        anchors: true,
      }}
      ref={lenisRef}
    >
      {children}
    </ReactLenis>
  );
}
