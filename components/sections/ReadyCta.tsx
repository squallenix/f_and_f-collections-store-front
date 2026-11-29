import type { PublicContact } from "@/lib/types";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function ReadyCta({ contact }: { contact: PublicContact | null }) {
  return (
    <section aria-label="Ready to order" className="bg-rust">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-5 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-10 md:py-12">
        <div>
          <h2 className="text-[26px] font-extrabold tracking-tight text-white sm:text-[30px]">
            Ready to Order?
          </h2>
          <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-white/85 sm:text-[14.5px]">
            {contact
              ? `Message us on WhatsApp at ${contact.phoneLocal} for today's prices and fast delivery.`
              : "Our dispatch number is coming soon — message us for today's prices as soon as it is live."}
          </p>
        </div>
        <WhatsAppButton
          contact={contact}
          placement="FOOTER"
          label="Message on WhatsApp"
          variant="white"
          className="w-full shrink-0 md:w-auto"
          iconClassName="h-4 w-4"
        />
      </div>
    </section>
  );
}
