"use client";

import React, { useState } from "react";

interface GalleryImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
}

export function GalleryImage({
  src,
  alt,
  className = "w-full h-full object-cover block",
  loading = "lazy",
}: GalleryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-surface-container-low text-on-surface-variant p-4 text-center border border-outline-variant"
      >
        <span className="font-headline italic text-headline-sm text-on-surface">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
