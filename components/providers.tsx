"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";

let lenisInstance: Lenis | null = null;

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    lenisRef.current = new Lenis({
      duration: 1.4,
      easing: (t: number) =>
        Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      lerp: 0.1,
      wheelMultiplier: 1.1,
      touchMultiplier: 2,
      infinite: false,
      autoRaf: true,
    });
    lenisInstance = lenisRef.current;

    return () => {
      lenisRef.current?.destroy();
      if (lenisInstance === lenisRef.current) lenisInstance = null;
      lenisRef.current = null;
    };
  }, []);

  return <div className="min-h-screen w-full" data-lenis>{children}</div>;
}

export function scrollTo(href: string) {
  if (typeof window === "undefined") return;
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el && lenisInstance) {
    lenisInstance.scrollTo(el, { offset: -80 });
  } else if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
