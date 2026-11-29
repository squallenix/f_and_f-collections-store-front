import type { PublicBanner, PublicContact } from "@/lib/types";
import { resolveImageUrl } from "@/lib/media";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function PromoBanners({
  banners,
  contact,
}: {
  banners: PublicBanner[];
  contact: PublicContact | null;
}) {
  if (!banners.length) return null;

  return (
    <section aria-label="Seasonal offers" className="pb-4">
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {banners.map((banner) => (
            <article
              key={banner.slotNumber}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-peach/70 sm:flex-row sm:items-stretch"
            >
              <div className="flex flex-1 flex-col gap-2 p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-rust">
                  Promo {banner.slotNumber}
                </p>
                <h3 className="text-[17px] font-extrabold leading-snug tracking-tight text-ink">
                  {banner.titleEn}
                </h3>
                <p className="bn text-[13px] font-medium text-rust/90">
                  {banner.subtitleBn}
                </p>
                <div className="mt-auto pt-3">
                  <WhatsAppButton
                    contact={contact}
                    placement="HERO"
                    label={banner.ctaText}
                    variant="outline"
                    className="w-full sm:w-auto"
                    iconClassName="h-[15px] w-[15px]"
                  />
                </div>
              </div>
              <div className="relative h-32 w-full shrink-0 sm:h-auto sm:w-[42%]">
                <SafeImage
                  src={resolveImageUrl(banner.imageUrl)}
                  alt={banner.titleEn}
                  fallbackLabel={`Promo ${banner.slotNumber}`}
                  sizes="(max-width: 640px) 100vw, 220px"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
