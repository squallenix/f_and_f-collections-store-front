import type { PublicContact } from "@/lib/types";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function StickyMobileBar({ contact }: { contact: PublicContact | null }) {
  if (!contact) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
      <WhatsAppButton
        contact={contact}
        placement="STICKY_MOBILE_BAR"
        label="Message on WhatsApp for Price & Orders"
        className="w-full"
      />
    </div>
  );
}
