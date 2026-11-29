import Image from "next/image";
import type { PublicContact } from "@/lib/types";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Footer({ contact }: { contact: PublicContact | null }) {
  const adminUrl = process.env.ADMIN_URL;

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-line bg-surface"
    >
      <div className="mx-auto w-full max-w-[1180px] px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 overflow-hidden rounded-2xl ring-1 ring-line">
                <Image
                  src="/images/logo.webp"
                  alt=""
                  width={96}
                  height={96}
                  className="h-full w-full object-cover"
                />
              </span>
              <div className="leading-tight">
                <p className="text-[15px] font-extrabold tracking-tight text-ink">
                  F&amp;F Collection &amp; Delivery Services
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-rust">
                  100% Pure Organic Spices
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-muted">
              100% pure organic spices in food-grade plastic containers,
              delivered to your doorstep.
            </p>
          </div>

          <div className="md:text-right">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
              Direct Order &amp; Inquiries
            </p>
            {contact ? (
              <p className="mt-2 text-[22px] font-extrabold tracking-tight text-ink">
                {contact.phoneLocal}
              </p>
            ) : (
              <p className="mt-2 text-[14px] font-semibold text-muted">
                Dispatch number coming soon
              </p>
            )}
            <WhatsAppButton
              contact={contact}
              placement="FOOTER"
              label="Order via WhatsApp"
              className="mt-4 w-full md:w-auto"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Cash on delivery · Doorstep inspection of sealed jars · Dhaka
            delivery window 10am–8pm
          </p>
          {adminUrl ? (
            <a
              href={adminUrl}
              className="font-medium text-muted underline decoration-line underline-offset-4 transition-colors hover:text-rust"
            >
              Admin
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
