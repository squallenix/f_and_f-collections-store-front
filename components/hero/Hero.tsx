import type { PublicBanner, PublicContact } from "@/lib/types";
import { resolveImageUrl } from "@/lib/media";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  ArrowDownIcon,
  CheckCircleIcon,
  LeafIcon,
} from "@/components/ui/icons";

const TRUST = [
  { label: "100%", caption: "Pure & natural" },
  { label: "Plastic jars", caption: "Food-grade sealed" },
  { label: "Fast", caption: "Home delivery" },
];

const FALLBACK = {
  titleEn: "100% Pure & Natural Daily-Use Spices",
  subtitleBn: "১০০% বিশুদ্ধ দৈনন্দিন ব্যবহার উপযোগী পণ্য",
  ctaText: "Text on WhatsApp for Price & Orders",
  imageUrl: "/images/spices.webp",
};

export function Hero({
  banner,
  contact,
}: {
  banner: PublicBanner | null;
  contact: PublicContact | null;
}) {
  const image = banner
    ? resolveImageUrl(banner.imageUrl)
    : FALLBACK.imageUrl;

  return (
    <section
      id="top"
      className="relative overflow-hidden scroll-mt-20 border-b border-line/70"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-[460px] w-[460px] rounded-full bg-peach opacity-80 blur-3xl"
      />
      <div className="relative mx-auto grid w-full max-w-[1180px] gap-9 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-16">
        <div className="order-2 lg:order-1">
          <span className="inline-flex items-center gap-2 rounded-full bg-peach px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-rust">
            <LeafIcon className="h-3.5 w-3.5" />
            100% Organic &amp; Pure
          </span>

          <h1 className="mt-5 text-balance text-[36px] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-[46px]">
            {banner?.titleEn ?? FALLBACK.titleEn}
          </h1>

          <p className="bn mt-3 text-[17px] font-semibold text-rust sm:text-[19px]">
            {banner?.subtitleBn ?? FALLBACK.subtitleBn}
          </p>

          <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-muted sm:text-[15px]">
            Freshly ground, aroma-locked and hygienically packed in food-grade
            transparent plastic jars — strictly no glass. Authentic kitchen
            essentials with zero adulteration, delivered straight to your
            doorstep.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton
              contact={contact}
              placement="HERO"
              label={banner?.ctaText ?? FALLBACK.ctaText}
              showNumber
              className="w-full sm:w-auto"
            />
            <a
              href="#products"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-rust/30 hover:text-rust"
            >
              Explore Spices
              <ArrowDownIcon className="h-4 w-4" />
            </a>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-5">
            {TRUST.map((item) => (
              <div key={item.label}>
                <dt className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-rust">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[11.5px] leading-snug text-muted">
                  {item.caption}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-[26px] border border-line bg-surface p-2 shadow-soft">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[18px] bg-peach sm:aspect-[16/10]">
              <SafeImage
                src={image}
                alt={
                  banner
                    ? `${banner.titleEn} — F&F Collection spice jars`
                    : "F&F Collection spice jars in food-grade plastic containers"
                }
                fallbackLabel="F&F Collection"
                priority
                sizes="(max-width: 1024px) 100vw, 520px"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/30 to-transparent"
              />
            </div>
            <div className="flex items-center justify-between gap-3 px-3 py-3">
              <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-rust">
                Fresh batch in food-grade plastic
              </p>
              <span className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-green-deep">
                <CheckCircleIcon className="h-4 w-4" />
                Airtight sealed
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
