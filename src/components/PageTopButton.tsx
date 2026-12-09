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
    const scrollingEl = document.scrollingElement || document.documentElement;
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    } catch {
      window.scrollTo(0, 0);
    }

    if (scrollingEl && scrollingEl.scrollTop > 0) {
      scrollingEl.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (document.documentElement.scrollTop > 0) {
      document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (document.body.scrollTop > 0) {
      document.body.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <button
      id="page-top-btn"
      type="button"
      onClick={handleScrollToTop}
      aria-label="Lên đầu trang / Back to top"
      className={`btn-page-top fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 w-11 h-11 bg-surface/95 border border-accent text-on-surface inline-flex flex-col items-center justify-center cursor-pointer shadow-sm ${
        visible ? "is-visible" : ""
      }`}
    >
      <ArrowUp
        className="page-top-arrow w-5 h-5 text-on-surface pointer-events-none"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </button>
  );
}
