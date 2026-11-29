import { getStorefront } from "@/lib/storefront";
import type { StorefrontPayload } from "@/lib/types";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { Hero } from "@/components/hero/Hero";
import { ProductGrid } from "@/components/product/ProductGrid";
import { PromoBanners } from "@/components/product/PromoBanners";
import { QualityPromise } from "@/components/sections/QualityPromise";
import { HowToOrder } from "@/components/sections/HowToOrder";
import { ReadyCta } from "@/components/sections/ReadyCta";
import { CatalogUnavailable } from "@/components/sections/CatalogUnavailable";

export default async function HomePage() {
  let payload: StorefrontPayload | null = null;

  try {
    payload = await getStorefront();
  } catch {
    // A backend hiccup must never take the page down.
    payload = null;
  }

  const contact = payload?.primaryContact ?? null;
  const banners = payload?.banners ?? [];
  const heroBanner = banners[0] ?? null;
  const promoBanners = banners.filter((banner) => banner.slotNumber > 1);

  return (
    <div className="flex min-h-full flex-1 flex-col pb-24 lg:pb-0">
      <Header contact={contact} />
      <main className="flex-1">
        {payload ? (
          <>
            <Hero banner={heroBanner} contact={contact} />
            <ProductGrid products={payload.products} contact={contact} />
            <PromoBanners banners={promoBanners} contact={contact} />
            <QualityPromise />
            <HowToOrder contact={contact} />
            <ReadyCta contact={contact} />
          </>
        ) : (
          <CatalogUnavailable />
        )}
      </main>
      <Footer contact={contact} />
      <StickyMobileBar contact={contact} />
    </div>
  );
}
