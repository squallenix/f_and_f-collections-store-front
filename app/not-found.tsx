import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-rust">
        Page not found
      </p>
      <h1 className="mt-4 text-[30px] font-extrabold tracking-tight text-ink sm:text-[36px]">
        This shelf is empty
      </h1>
      <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted">
        The page you were looking for isn&apos;t here. Our spice collection is
        just a tap away.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex min-h-11 items-center justify-center rounded-xl bg-green px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-green-deep"
      >
        Back to the collection
      </Link>
    </div>
  );
}
