import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** A modern phone frame. The screen is 9:19.5; content scales with the frame width. */
export function Phone({ children, className, glow = true }: { children: ReactNode; className?: string; glow?: boolean }) {
  return (
    <div className={cn("relative aspect-[9/19.2] w-[19rem]", className)}>
      {glow && <div aria-hidden className="absolute -inset-10 rounded-full bg-marigold/25 blur-[80px]" />}
      <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-b from-[#2b3438] via-[#11181b] to-[#2b3438] p-[3.2%] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.7),inset_0_0_0_1.5px_rgb(255_255_255/0.12)]">
        <div className="relative h-full w-full overflow-hidden rounded-[2.6rem] bg-paper">
          {/* Dynamic island */}
          <div className="absolute left-1/2 top-[1.6%] z-30 h-[3.4%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
          {children}
        </div>
      </div>
      {/* side buttons */}
      <span aria-hidden className="absolute -left-[3px] top-[22%] h-[7%] w-[3px] rounded-l bg-[#2b3438]" />
      <span aria-hidden className="absolute -left-[3px] top-[31%] h-[11%] w-[3px] rounded-l bg-[#2b3438]" />
      <span aria-hidden className="absolute -right-[3px] top-[27%] h-[14%] w-[3px] rounded-r bg-[#2b3438]" />
    </div>
  );
}

/** Status bar inside a screen. */
export function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between px-[7%] pt-[4.2%] text-[0.62rem] font-semibold", dark ? "text-white" : "text-ink")}>
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <span className="flex items-end gap-[2px]">
          {[4, 6, 8, 10].map((h) => (
            <span key={h} className={cn("w-[3px] rounded-sm", dark ? "bg-white" : "bg-ink")} style={{ height: h }} />
          ))}
        </span>
        <span className={cn("ml-1 h-[9px] w-[18px] rounded-[3px] border", dark ? "border-white" : "border-ink")}>
          <span className={cn("m-[1px] block h-[5px] w-[11px] rounded-[1px]", dark ? "bg-white" : "bg-ink")} />
        </span>
      </span>
    </div>
  );
}
