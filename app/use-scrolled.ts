"use client";

import { useEffect, useState } from "react";

/* Sayfa biraz kaydırıldı mı: yapışkan üst çubuk buna göre alt çizgi alır, telefonda logo küçülür. */
export function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return scrolled;
}
