"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { EASE, Kicker, Words } from "@/components/ui/reveal";
import { faqs } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-paper pb-24 sm:pb-32">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Kicker>Questions</Kicker>
          <h2 className="display mt-6 text-[clamp(2.4rem,5vw,4.2rem)] text-ink">
            <Words text="Asked, and answered." hot={["answered."]} tone="teal" />
          </h2>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => (
            <li key={f.q}>
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left" aria-expanded={open === i}>
                <span className="text-lg font-bold text-ink">{f.q}</span>
                <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500", open === i ? "rotate-45 border-teal bg-teal text-white" : "border-line text-ink")}>
                  <Plus className="h-4 w-4" />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }} className="overflow-hidden">
                    <p className="max-w-2xl pb-6 leading-relaxed text-ink-soft">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
