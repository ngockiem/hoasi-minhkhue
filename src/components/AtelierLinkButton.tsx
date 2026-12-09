"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";

interface AtelierBorderProps {
  children: React.ReactNode;
  className?: string;
}

function useCounterClockwiseBorder(
  ref: React.RefObject<HTMLElement | null>,
  pathRef: React.RefObject<SVGPathElement | null>,
  svgRef: React.RefObject<SVGSVGElement | null>
) {
  useEffect(() => {
    const btn = ref.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!btn || !path || !svg) return;

    let w = 0;
    let h = 0;
    let P = 0;
    let curStart = 0;
    let curEnd = 0;
    let rafId: number | null = null;

    function easeOutCubic(t: number) {
      return 1 - Math.pow(1 - t, 3);
    }

    function easeInOutCubic(t: number) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function renderStroke() {
      if (!P || !path) return;
      const len = Math.max(0, curEnd - curStart);
      path.style.strokeDasharray = `${len.toFixed(2)} ${(2 * P).toFixed(2)}`;
      path.style.strokeDashoffset = `${(-curStart).toFixed(2)}`;
    }

    function measure(resetToRest: boolean) {
      if (!btn || !path || !svg) return;
      const rect = btn.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      w = Math.max(2, rect.width - 1);
      h = Math.max(2, rect.height - 1);
      P = 2 * (w + h);
      svg.setAttribute("viewBox", `0 0 ${rect.width.toFixed(1)} ${rect.height.toFixed(1)}`);
      const x0 = "0.5";
      const y0 = "0.5";
      const x1 = (rect.width - 0.5).toFixed(1);
      const y1 = (rect.height - 0.5).toFixed(1);
      const lap = ` L ${x1} ${y1} L ${x1} ${y0} L ${x0} ${y0} L ${x0} ${y1}`;
      path.setAttribute("d", `M ${x0} ${y1}${lap}${lap}`);
      if (resetToRest) {
        curStart = 0;
        curEnd = w;
        renderStroke();
      }
    }

    function animateTo(
      targetStart: number,
      targetEnd: number,
      duration: number,
      easeFn: (t: number) => number,
      normalizeAfter: boolean
    ) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      const fromStart = curStart;
      const fromEnd = curEnd;
      const t0 = performance.now();

      function step(now: number) {
        const raw = Math.min(1, (now - t0) / duration);
        const p = easeFn(raw);
        curStart = fromStart + (targetStart - fromStart) * p;
        curEnd = fromEnd + (targetEnd - fromEnd) * p;
        renderStroke();
        if (raw < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          rafId = null;
          if (normalizeAfter) {
            curStart = 0;
            curEnd = w;
            renderStroke();
          }
        }
      }

      rafId = requestAnimationFrame(step);
    }

    measure(true);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => {
        measure(!rafId && curStart === 0 && curEnd <= w + 1);
      });
      observer.observe(btn);
    }

    const onEnter = () => {
      measure(false);
      if (curStart >= P) {
        curStart -= P;
        curEnd -= P;
      }
      animateTo(0, P, curStart > 0 ? 520 : 540, easeOutCubic, false);
    };

    const onLeave = () => {
      if (!P) return;
      animateTo(P, P + w, 620, easeInOutCubic, true);
    };

    btn.addEventListener("mouseenter", onEnter);
    btn.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
      btn.removeEventListener("mouseenter", onEnter);
      btn.removeEventListener("mouseleave", onLeave);
    };
  }, [ref, pathRef, svgRef]);
}

export function AtelierLink({
  href,
  children,
  className = "",
  target,
  rel,
}: AtelierBorderProps & {
  href: string;
  target?: string;
  rel?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useCounterClockwiseBorder(ref, pathRef, svgRef);

  const isExternal = href.startsWith("http") || target === "_blank";

  if (isExternal) {
    return (
      <a
        ref={ref}
        href={href}
        target={target}
        rel={rel}
        className={`btn-atelier-link ${className}`}
      >
        {children}
        <svg ref={svgRef} className="btn-border-svg" aria-hidden="true">
          <path ref={pathRef} className="btn-border-path" />
        </svg>
      </a>
    );
  }

  return (
    <Link ref={ref} href={href} className={`btn-atelier-link ${className}`}>
      {children}
      <svg ref={svgRef} className="btn-border-svg" aria-hidden="true">
        <path ref={pathRef} className="btn-border-path" />
      </svg>
    </Link>
  );
}

export function AtelierLinkButton({
  children,
  className = "",
  onClick,
  type = "button",
  id,
}: AtelierBorderProps & {
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  id?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useCounterClockwiseBorder(ref, pathRef, svgRef);

  return (
    <button
      ref={ref}
      id={id}
      type={type}
      onClick={onClick}
      className={`btn-atelier-link ${className}`}
    >
      {children}
      <svg ref={svgRef} className="btn-border-svg" aria-hidden="true">
        <path ref={pathRef} className="btn-border-path" />
      </svg>
    </button>
  );
}
