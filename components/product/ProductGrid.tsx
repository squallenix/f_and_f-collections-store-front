import type { PublicContact, PublicProduct } from "@/lib/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ProductCard } from "./ProductCard";

export function ProductGrid({
  products,
  contact,
}: {
  products: PublicProduct[];
  contact: PublicContact | null;
}) {
  return (
    <section id="products" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6">
        <SectionHeading
          kicker="01 / Daily Kitchen Essentials"
          title="Our Pure Spice Collection"
          intro="Hygienically packed in food-grade clear plastic containers with zero glass. Text us on WhatsApp for today's fresh batch availability and pricing."
        />

        {products.length ? (
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                contact={contact}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-line bg-peach/60 px-6 py-12 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-rust">
              Fresh batch in progress
            </p>
            <p className="mx-auto mt-3 max-w-md text-[15px] font-semibold leading-relaxed text-ink">
              The fresh batch is being packed right now.
            </p>
            <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-muted">
              Message us on WhatsApp for today&apos;s availability, jar sizes and
              delivery slots.
            </p>
            <div className="mt-6 flex justify-center">
              <WhatsAppButton
                contact={contact}
                placement="HERO"
                label="Ask about today's availability"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
