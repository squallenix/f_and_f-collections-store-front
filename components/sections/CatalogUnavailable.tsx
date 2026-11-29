export function CatalogUnavailable() {
  return (
    <section className="mx-auto flex w-full max-w-[1180px] flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-peach text-rust">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          aria-hidden="true"
          className="h-6 w-6"
        >
          <path d="M12 8v5" />
          <circle cx="12" cy="16.5" r="0.6" fill="currentColor" />
          <path d="M12 3l9 16H3l9-16Z" />
        </svg>
      </span>
      <h1 className="mt-5 text-[28px] font-extrabold tracking-tight text-ink sm:text-[32px]">
        We couldn&apos;t load the catalog just now
      </h1>
      <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted">
        The shop is still open — our spice list just isn&apos;t loading this
        second. Give it another try, or check back in a moment.
      </p>
      <a
        href="/"
        className="mt-7 inline-flex min-h-11 items-center justify-center rounded-xl bg-green px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-green-deep"
      >
        Try again
      </a>
    </section>
  );
}
