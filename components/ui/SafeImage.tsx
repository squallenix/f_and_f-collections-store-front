"use client";

import Image from "next/image";
import { useState } from "react";

/** Tiny 1×1 peach data-URL used as blur placeholder for remote images. */
const BLUR_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8f5qhHgAHIAJhfhfzWAAAAABJRU5ErkJggg==";

interface SafeImageProps {
  src: string | null;
  alt: string;
  className?: string;
  /** Preload the image (above-the-fold hero, LCP candidate). */
  preload?: boolean;
  fallbackLabel?: string;
  sizes?: string;
}

/**
 * Optimised image wrapper for API-hosted media.
 *
 * Uses `next/image` with `fill` so the parent controls dimensions and the
 * Next.js optimizer handles format conversion, responsive `srcset`, and
 * CDN-level caching. Falls back to a styled peach block when the URL is
 * missing or the fetch fails.
 */
export function SafeImage({
  src,
  alt,
  className = "",
  preload = false,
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
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
      quality={75}
      placeholder="blur"
      blurDataURL={BLUR_DATA_URL}
      preload={preload}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
