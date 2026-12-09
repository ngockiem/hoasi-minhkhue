"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function PageTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      setVisible(window.scrollY > 320);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  const handleScrollToTop = () => {
    const startY =
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;
    if (startY <= 0) return;

    const rootEl = document.documentElement;
    const prevBehavior = rootEl.style.scrollBehavior;
    rootEl.style.scrollBehavior = "auto";
    const duration = Math.min(900, Math.max(480, startY * 0.42));
    let startTime: number | null = null;
    let animId: number | null = null;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const cancelOnInput = () => {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
        rootEl.style.scrollBehavior = prevBehavior;
      }
      window.removeEventListener("wheel", cancelOnInput);
      window.removeEventListener("touchstart", cancelOnInput);
    };

    window.addEventListener("wheel", cancelOnInput, { passive: true, once: true });
    window.addEventListener("touchstart", cancelOnInput, {
      passive: true,
      once: true,
    });

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      const nextY = Math.round(startY * (1 - easeInOutCubic(progress)));
      window.scrollTo(0, nextY);
      if (progress < 1) {
        animId = requestAnimationFrame(step);
      } else {
        animId = null;
        rootEl.style.scrollBehavior = prevBehavior;
        window.removeEventListener("wheel", cancelOnInput);
        window.removeEventListener("touchstart", cancelOnInput);
      }
    };

    animId = requestAnimationFrame(step);
  };

  return (
    <button
      id="page-top-btn"
      type="button"
      onClick={handleScrollToTop}
      aria-label="Lên đầu trang / Back to top"
      className={`btn-page-top fixed bottom-6 right-6 md:bottom-8 md:right-8 z-30 w-11 h-11 bg-surface/95 border border-accent text-on-surface inline-flex flex-col items-center justify-center cursor-pointer shadow-sm ${
        visible ? "is-visible" : ""
      }`}
    >
      <ArrowUp
        className="page-top-arrow w-5 h-5 text-on-surface"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </button>
  );
}
