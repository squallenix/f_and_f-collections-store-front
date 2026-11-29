import type { PublicProduct } from "./types";

export const BANGLADESH_E164 = /^8801[3-9]\d{8}$/;

export function waLink(
  phoneE164: string,
  product?: Pick<PublicProduct, "nameEn" | "nameBn">,
): string {
  const text = product
    ? `Assalamu Alaikum, I want to know today's price for ${product.nameEn} (${product.nameBn}).`
    : "Assalamu Alaikum, I want to know today's prices and delivery details.";

  return `https://wa.me/${phoneE164}?text=${encodeURIComponent(text)}`;
}
