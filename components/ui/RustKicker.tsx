export function RustKicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-rust">
      <span aria-hidden="true" className="h-px w-6 bg-rust/50" />
      {children}
    </p>
  );
}
