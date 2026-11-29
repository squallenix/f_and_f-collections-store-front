import { SectionHeading } from "@/components/ui/SectionHeading";
import { JarIcon, ShieldIcon, TruckIcon } from "@/components/ui/icons";

const CARDS = [
  {
    icon: ShieldIcon,
    title: "100% Pure & Adulteration-Free",
    body: "Every batch is sourced from trusted farms and ground cleanly without fillers, artificial dyes or preservatives.",
  },
  {
    icon: JarIcon,
    title: "Food-Grade Sealed Plastic Jars",
    body: "Packed immediately in durable food-grade transparent plastic jars — no fragile glass — to lock in natural oils, colour and aroma safely.",
    bangla: "খাদ্য-উপযোগী প্লাস্টিক জার — সুগন্ধ, রঙ ও বিশুদ্ধতা সুরক্ষিত রাখে।",
  },
  {
    icon: TruckIcon,
    title: "Fast Home Delivery",
    body: "Quick, reliable doorstep delivery with convenient cash on delivery, so you can inspect your sealed jars on arrival.",
  },
];

export function QualityPromise() {
  return (
    <section id="quality" className="scroll-mt-20 bg-peach py-14 sm:py-16">
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6">
        <SectionHeading
          kicker="02 / Our Promise"
          title="Why Choose F&F Collection"
          intro="No fillers, no glass, no guesswork — just honest spices packed the same day they are ground."
        />

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {CARDS.map(({ icon: Icon, title, body, bangla }) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl border border-line/80 bg-surface p-6 shadow-card"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-peach text-rust">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-[15.5px] font-bold leading-snug text-ink">
                {title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                {body}
              </p>
              {bangla ? (
                <p className="bn mt-2 text-[12.5px] font-medium text-rust/85">
                  {bangla}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
