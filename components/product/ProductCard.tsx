import type { PublicContact, PublicProduct } from "@/lib/types";
import { resolveImageUrl } from "@/lib/media";
import { PACKAGING_LABELS } from "@/lib/packaging";
import { Badge } from "@/components/ui/Badge";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppButton, type WaProduct } from "@/components/ui/WhatsAppButton";
import { JarIcon } from "@/components/ui/icons";

export function ProductCard({
  product,
  contact,
}: {
  product: PublicProduct;
  contact: PublicContact | null;
}) {
  const packaging = PACKAGING_LABELS[product.packagingType];
  const outOfStock = product.stockStatus === "OUT_OF_STOCK";
  const waProduct: WaProduct = {
    id: product.id,
    nameEn: product.nameEn,
    nameBn: product.nameBn,
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition-shadow hover:shadow-soft">
      <div className="relative aspect-square overflow-hidden bg-peach">
        <SafeImage
          src={resolveImageUrl(product.imageUrl)}
          alt={`${product.nameEn} in a food-grade sealed plastic jar`}
          sizes="(max-width: 768px) 50vw, 280px"
          fallbackLabel={product.nameEn}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
            outOfStock ? "opacity-75 saturate-[0.85]" : ""
          }`}
        />
        <div className="absolute left-2.5 top-2.5">
          <Badge>{product.badgeText}</Badge>
        </div>
        {outOfStock ? (
          <div className="absolute right-2.5 top-2.5">
            <Badge className="bg-ink/85 text-white">স্টক নেই</Badge>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3.5 sm:p-4">
        <h3 className="text-[15px] font-bold leading-snug text-ink">
          {product.nameEn}
        </h3>
        <p className="bn text-[13.5px] font-medium leading-snug text-rust">
          {product.nameBn}
        </p>

        <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-muted">
          <JarIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>
            {packaging.en}
            <span className="mx-1 text-muted/50">•</span>
            <span className="bn">{packaging.bn}</span>
          </span>
        </p>

        {product.availableVolumes.length ? (
          <ul className="mt-1 flex flex-wrap gap-1">
            {product.availableVolumes.map((volume) => (
              <li
                key={volume}
                className="rounded-full border border-line bg-cream px-2 py-0.5 text-[10.5px] font-semibold text-muted"
              >
                {volume}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-3">
          <WhatsAppButton
            contact={contact}
            placement="PRODUCT_CARD"
            product={waProduct}
            label={
              outOfStock
                ? "Ask availability on WhatsApp"
                : "Text on WhatsApp for Price"
            }
            className="w-full"
            iconClassName="h-[15px] w-[15px]"
          />
        </div>
      </div>
    </article>
  );
}
