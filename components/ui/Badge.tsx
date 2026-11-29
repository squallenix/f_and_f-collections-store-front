import type { ReactNode } from "react";

export function Badge({
  children,
  className = "bg-surface/95 text-rust",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] shadow-sm ring-1 ring-black/5 ${className}`}
    >
      {children}
    </span>
  );
}
