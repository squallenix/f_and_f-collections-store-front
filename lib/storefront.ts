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
  // The catalog must reflect the admin panel immediately, so the server
  // regenerates it in the background one second after a view. `stale`/`expire`
  // stay at five minutes or more only because Next drops shorter-lived caches
  // out of the prerendered page; they are not how long old products are served.
  cacheLife({ stale: 300, revalidate: 1, expire: 3600 });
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
