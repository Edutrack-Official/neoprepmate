"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Check, History } from "lucide-react";
import { Kicker, Reveal, Words } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/** A mistake in the Oops zone: lit one day at a time, cleared on the third right day. */
function OopsTrack() {
  const [day, setDay] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setDay((d) => (d + 1) % 5), 1200);
    return () => clearInterval(id);
  }, []);
  const cleared = day >= 3;
  return (
    <div className="rounded-2xl bg-sand p-4">
      <p className="text-sm font-semibold text-ink">Biomolecules · Q.12</p>
      <div className="mt-3 flex items-center gap-2">
        {["Mon", "Wed", "Sat"].map((d, i) => (
          <div key={d} className="flex flex-1 flex-col items-center gap-1.5">
            <motion.span animate={{ scale: i < day ? [1, 1.25, 1] : 1 }} transition={{ duration: 0.4 }} className={cn("grid h-9 w-9 place-items-center rounded-full border-2 transition-colors", i < day ? "border-good bg-good" : "border-ink-soft/25")}>
              {i < day && <Check className="h-4 w-4 text-white" strokeWidth={3} />}
            </motion.span>
            <span className="font-mono text-[0.6rem] text-ink-soft">{d}</span>
          </div>
        ))}
        <AnimatePresence>
          {cleared && (
            <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="rounded-full bg-marigold px-3 py-1.5 text-xs font-extrabold text-ink">
              Cleared · +10
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Revision() {
  return (
    <section id="revision" className="relative overflow-hidden bg-[#f5f2fc] py-24 text-ink sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="dots-ink absolute inset-0 opacity-50" />
        <div className="absolute -left-40 top-0 h-[40rem] w-[40rem] rounded-full bg-violet/15 blur-[150px]" />
        <div className="absolute -right-40 bottom-0 h-[34rem] w-[34rem] rounded-full bg-signal/10 blur-[150px]" />
      </div>
      <div className="wrap relative">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker>04 · Revision</Kicker>
            <h2 className="display mt-6 max-w-4xl text-[clamp(2.3rem,5vw,4.3rem)]">
              <Words text="Your mistakes come back. Until they don't." hot={["come", "back."]} tone="teal" />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-ink-soft">Every question you get wrong — in practice, tests or reels — is saved and brought back at the right time. Mistakes are kept for all time, even on Free.</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[2rem] border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgb(91_63_196/0.4)]">
              <div className="flex items-center justify-between">
                <p className="display text-3xl text-signal">Oops zone</p>
                <span className="rounded-full bg-[#fbe9e1] px-3 py-1 text-xs font-bold text-signal">Wrong answers</span>
              </div>
              <p className="mt-3 text-sm text-ink-soft">Answer a question right on 3 different days and it&apos;s cleared — with +10 points each time you put one right.</p>
              <div className="mt-5">
                <OopsTrack />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-[2rem] border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgb(91_63_196/0.4)]">
              <div className="flex items-center justify-between">
                <p className="display text-3xl text-marigold-deep">Blur zone</p>
                <span className="rounded-full bg-marigold-tint px-3 py-1 text-xs font-bold text-marigold-deep">Slow or unsure</span>
              </div>
              <p className="mt-3 text-sm text-ink-soft">Right, but slower than expected? It goes here. Two quick right answers clear it.</p>
              <div className="mt-5 grid gap-2">
                {[
                  ["Kinematics · Q.4", "48 s", "18 s"],
                  ["Equilibrium · Q.9", "62 s", "21 s"],
                ].map(([q, a, b]) => (
                  <div key={q} className="flex items-center gap-3 rounded-2xl bg-sand p-3 text-sm">
                    <span className="font-semibold text-ink">{q}</span>
                    <span className="ml-auto font-mono text-xs text-ink-soft line-through">{a}</span>
                    <span className="font-mono text-xs font-bold text-good">→ {b}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="flex items-center gap-1.5 rounded-full bg-sand px-3 py-1.5">
                  <Bookmark className="h-3.5 w-3.5 text-marigold" /> Bookmarks with your notes
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-sand px-3 py-1.5">
                  <History className="h-3.5 w-3.5 text-marigold" /> History of everything cleared
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
