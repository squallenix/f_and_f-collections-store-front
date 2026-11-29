"use client";

import { useState } from "react";

interface SafeImageProps {
  src: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
  sizes?: string;
}

/**
 * Plain <img> for API-hosted media: the host can differ per environment, and
 * GridFS URLs are already immutable and cache-friendly. If the bytes are gone
 * (stale id, missing seed asset) it degrades to a designed peach block instead
 * of a broken-image icon.
 */
export function SafeImage({
  src,
  alt,
  className = "",
  priority = false,
  fallbackLabel,
  sizes,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        aria-label={alt}
        role="img"
        className={`flex items-center justify-center bg-gradient-to-br from-peach via-peach-deep to-peach ${className}`}
      >
        <span className="flex flex-col items-center gap-1.5 text-rust/70">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-8 w-8"
          >
            <path d="M20 4c0 9-5.5 13-11 13a5 5 0 0 1 0-10c4 0 6-1 11-3Z" />
            <path d="M4 21c1-6 5-9.5 10.5-12" />
          </svg>
          {fallbackLabel ? (
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
              {fallbackLabel}
            </span>
          ) : null}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
