"use client";

import { sendClickBeacon } from "@/lib/analytics";
import type { PublicContact, SourcePlacement } from "@/lib/types";
import { BANGLADESH_E164, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

/** Only what the link and the beacon need — keeps the client payload small. */
export interface WaProduct {
  id: string;
  nameEn: string;
  nameBn: string;
}

type Variant = "solid" | "white" | "outline";

const VARIANTS: Record<Variant, string> = {
  solid: "bg-green text-white hover:bg-green-deep",
  white: "bg-surface text-green-deep hover:bg-cream",
  outline:
    "border border-green/25 bg-surface text-green-deep hover:border-green/50 hover:bg-green/5",
};

interface WhatsAppButtonProps {
  contact: PublicContact | null;
  placement: SourcePlacement;
  product?: WaProduct;
  label?: string;
  /** Show the human-readable number on a second line. */
  showNumber?: boolean;
  variant?: Variant;
  className?: string;
  iconClassName?: string;
}

/**
 * Single CTA primitive: a real anchor (middle-click / long-press / new tab all
 * work) that fires one beacon on tap. Renders a quiet disabled state when the
 * store has no active dispatch number.
 */
export function WhatsAppButton({
  contact,
  placement,
  product,
  label,
  showNumber = false,
  variant = "solid",
  className = "",
  iconClassName = "h-4 w-4",
}: WhatsAppButtonProps) {
  const text = label ?? "Text on WhatsApp for Price";

  if (!contact || !BANGLADESH_E164.test(contact.phoneE164)) {
    return (
      <span
        className={`inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-line bg-surface px-4 py-2.5 text-center text-[13px] font-semibold leading-tight text-muted sm:text-sm ${className}`}
      >
        <WhatsAppIcon className={`${iconClassName} opacity-40`} />
        Dispatch number coming soon
      </span>
    );
  }

  return (
    <a
      href={waLink(contact.phoneE164, product)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        sendClickBeacon({
          sourcePlacement: placement,
          phoneUsed: contact.phoneE164,
          product: product
            ? { id: product.id, nameEn: product.nameEn }
            : undefined,
        })
      }
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold leading-tight transition-colors sm:text-sm ${VARIANTS[variant]} ${className}`}
    >
      <WhatsAppIcon className={`${iconClassName} shrink-0`} />
      <span className="flex flex-col items-start">
        <span>{text}</span>
        {showNumber ? (
          <span className="text-[11px] font-medium opacity-85">
            {contact.phoneLocal}
          </span>
        ) : null}
      </span>
    </a>
  );
}
