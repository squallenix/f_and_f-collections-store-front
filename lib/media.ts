const API_ORIGIN = (
  process.env.API_ORIGIN ?? "https://f-and-f-collections-backend.onrender.com"
).replace(/\/$/, "");

/**
 * The API can hand back three shapes of `imageUrl`:
 *   1. absolute CDN / API URL               -> use as-is
 *   2. absolute URL pointing at localhost    -> re-host on the real API origin
 *   3. site-relative path ("/images/…")      -> resolve against the API origin
 *
 * Localhost URLs come from a backend whose MEDIA_PUBLIC_BASE_URL is unset; the
 * GridFS bytes are served by the same path on the real host, so rewriting the
 * origin is enough to make the photo load.
 */
export function resolveImageUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;

  if (raw.startsWith("/")) return `${API_ORIGIN}${raw}`;

  try {
    const url = new URL(raw);
    const isLoopback =
      url.hostname === "127.0.0.1" ||
      url.hostname === "localhost" ||
      url.hostname === "0.0.0.0";

    if (isLoopback) return `${API_ORIGIN}${url.pathname}${url.search}`;

    // Same API host but a stale scheme (the backend can hand back http:// URLs)
    // would be blocked as mixed content on an https deployment.
    if (url.hostname === new URL(API_ORIGIN).hostname) {
      return `${API_ORIGIN}${url.pathname}${url.search}`;
    }

    return url.toString();
  } catch {
    return null;
  }
}
