"use client";

import { getDeviceType } from "./device";
import { BANGLADESH_E164 } from "./whatsapp";
import type { SourcePlacement } from "./types";

interface ClickBeaconInput {
  sourcePlacement: SourcePlacement;
  phoneUsed: string;
  product?: { id: string; nameEn: string };
}

/**
 * Fire-and-forget. Goes through the same-origin /backend rewrite because a JSON
 * Blob is not a simple request and would be CORS-blocked cross-origin.
 * One beacon per tap, never awaited, never retried.
 */
export function sendClickBeacon({
  sourcePlacement,
  phoneUsed,
  product,
}: ClickBeaconInput): void {
  if (!BANGLADESH_E164.test(phoneUsed)) return;

  const payload = {
    ...(product
      ? { productId: product.id, productNameEn: product.nameEn }
      : {}),
    sourcePlacement,
    phoneUsed,
    deviceType: getDeviceType(),
  };

  try {
    navigator.sendBeacon(
      "/backend/api/public/analytics/click",
      new Blob([JSON.stringify(payload)], { type: "application/json" }),
    );
  } catch {
    // Analytics must never block the order.
  }
}
