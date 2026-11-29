import type { PublicContact } from "@/lib/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowToOrder({ contact }: { contact: PublicContact | null }) {
  const steps = [
    {
      number: "01",
      title: "Browse Our Spices",
      body: "Pick the pure daily-use spices your kitchen needs from our fresh food-grade sealed plastic jar collection.",
    },
    {
      number: "02",
      title: contact
        ? `Text on WhatsApp (${contact.phoneLocal})`
        : "Text on WhatsApp for Price & Order",
      body: contact
        ? "Send us a quick message to get today's prices and confirm your delivery address."
        : "Our dispatch number is coming soon — the rest of the catalog stays available in the meantime.",
    },
    {
      number: "03",
      title: "Receive with Cash on Delivery",
      body: "Your sealed jars arrive at your doorstep, ready for inspection and payment on delivery.",
    },
  ];

  return (
    <section id="order" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6">
        <SectionHeading
          kicker="03 / Simple Process"
          title="How to Order"
          intro="Three small steps between you and a fresh, aroma-locked batch of spices."
        />

        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col rounded-2xl border border-line bg-peach-deep/70 p-6"
            >
              <span
                aria-hidden="true"
                className="text-[30px] font-extrabold leading-none tracking-tight text-rust/35"
              >
                {step.number}
              </span>
              <h3 className="mt-3 text-[15.5px] font-bold leading-snug text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
