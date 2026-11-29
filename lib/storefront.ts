import { cacheLife, cacheTag } from "next/cache";
import type { StorefrontPayload } from "./types";

const API_ORIGIN =
  process.env.API_ORIGIN ?? "https://f-and-f-collections-backend.onrender.com";

/**
 * One cached read for the whole storefront. Throws on any failure so a bad
 * backend response is never baked into the ISR cache; the page renders the
 * "catalog unavailable" shell instead.
 */
export async function getStorefront(): Promise<StorefrontPayload> {
  "use cache";
  cacheLife({ revalidate: 300, stale: 300 });
  cacheTag("products", "banners", "contacts");

  const res = await fetch(`${API_ORIGIN}/api/public/storefront`, {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    throw new Error(`Storefront request failed with ${res.status}`);
  }

  return (await res.json()) as StorefrontPayload;
}
