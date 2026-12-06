// A clearly marked box for images that still need to be added.
export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-3xl border-2 border-dashed border-muted/40 bg-[repeating-linear-gradient(45deg,#ecebe5_0,#ecebe5_12px,#f3f2ed_12px,#f3f2ed_24px)] p-6 text-center ${className}`}
    >
      <span className="rounded-full bg-paper px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted">
        {label}
      </span>
    </div>
  );
}
