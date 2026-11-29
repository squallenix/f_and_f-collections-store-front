import Image from "next/image";
import type { PublicContact } from "@/lib/types";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const LINKS = [
  { href: "#products", label: "Products" },
  { href: "#quality", label: "Quality" },
  { href: "#order", label: "How to Order" },
  { href: "#contact", label: "Contact" },
];

export function Header({ contact }: { contact: PublicContact | null }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center gap-3 px-4 sm:px-6">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 rounded-lg"
          aria-label="F&F Collection — back to top"
        >
          <span className="relative h-10 w-10 overflow-hidden rounded-xl ring-1 ring-line">
            <Image
              src="/images/logo.webp"
              alt="F&F Collection logo"
              width={80}
              height={80}
              priority
              className="h-full w-full object-cover"
            />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold tracking-tight text-ink">
              F&amp;F Collection
            </span>
            <span className="hidden text-[9px] font-semibold uppercase tracking-[0.18em] text-rust sm:block">
              &amp; Delivery Services
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="ml-6 hidden items-center gap-7 lg:flex"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-muted transition-colors hover:text-rust"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center">
          <WhatsAppButton
            contact={contact}
            placement="HEADER"
            label={contact ? contact.phoneLocal : "WhatsApp"}
            className="!min-h-10 !rounded-full !px-3.5 !py-2 text-[12.5px] sm:text-[13px]"
            iconClassName="h-[15px] w-[15px]"
          />
        </div>
      </div>
    </header>
  );
}
