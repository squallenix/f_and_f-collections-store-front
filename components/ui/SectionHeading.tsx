import type { ReactNode } from "react";
import { RustKicker } from "./RustKicker";

export function SectionHeading({
  kicker,
  title,
  intro,
  id,
}: {
  kicker: string;
  title: ReactNode;
  intro?: string;
  id?: string;
}) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <div className="max-w-2xl">
        <RustKicker>{kicker}</RustKicker>
        <h2
          id={id}
          className="mt-3 text-[28px] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-[32px]"
        >
          {title}
        </h2>
      </div>
      {intro ? (
        <p className="max-w-md text-[14px] leading-relaxed text-muted lg:text-right">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
