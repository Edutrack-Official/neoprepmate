import { cn } from "@/lib/utils";

/** The app tile: teal rounded square, dotted grid, marigold N-arrow (from branding/neoprepmate-icon.svg). */
export function Mark({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/icon.svg" alt="" width={40} height={40} className={cn("h-10 w-10 rounded-[11px]", className)} />
  );
}

/** Lockup: tile + Neo·Prep·Mate wordmark. */
export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Mark />
      <span className="flex flex-col leading-none">
        <span className={cn("display text-[1.45rem] tracking-[-0.01em]", dark ? "text-on-dark" : "text-teal")}>
          Neo<span className="text-marigold">Prep</span>Mate
        </span>
        <span className={cn("font-mono text-[0.5rem] uppercase tracking-[0.28em]", dark ? "text-on-dark-muted" : "text-ink-soft")}>by NeoTechMate</span>
      </span>
    </span>
  );
}
