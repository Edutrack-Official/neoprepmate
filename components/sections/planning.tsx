"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRightLeft, BookOpen, CalendarCheck, Check, Clock, Target } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const ITEMS = [
  { t: "Biomolecules", s: "Biology", c: "#2f62c8" },
  { t: "Laws of Motion", s: "Physics", c: "#d98a06" },
  { t: "Chemical Bonding", s: "Chemistry", c: "#0e5e5a" },
  { t: "Cell Cycle & Division", s: "Biology", c: "#2f62c8" },
];

/** The weekly board: chapters get ticked; the one left on Sunday carries into next week. */
function Board() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % 5), 1700);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-3 sm:text-sm">
      {["Week 3 · this week", "Week 4", "Week 5"].map((w, wi) => (
        <div key={w} className={cn("rounded-2xl p-2.5 sm:p-3", wi === 0 ? "bg-teal-tint" : "bg-sand", wi === 2 && "hidden sm:block")}>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-ink-soft">{w}</p>
          <div className="mt-2.5 grid gap-1.5">
            {wi === 2 && <p className="rounded-lg border border-dashed border-ink-soft/30 px-2 py-2 text-center font-semibold text-ink-soft">+ Plan next week</p>}
            {ITEMS.map((it, k) => {
              const carried = k === 3 && tick >= 4;
              if ((carried ? 1 : 0) !== wi) return null;
              const done = k < tick && k !== 3;
              return (
                <motion.div layout key={it.t} transition={{ duration: 0.7, ease: EASE }} className="rounded-xl bg-white p-2 shadow-sm">
                  <div className="flex items-center gap-1.5">
                    <span className={cn("grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors", done ? "border-teal bg-teal" : "border-line")}>{done && <Check className="h-2.5 w-2.5 text-white" strokeWidth={4} />}</span>
                    <span className={cn("truncate font-semibold", done && "text-ink-soft line-through")}>{it.t}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 pl-5">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: it.c }} />
                    <span className="text-[0.62rem] text-ink-soft">{it.s}</span>
                    {carried && <span className="ml-auto rounded bg-marigold-tint px-1.5 text-[0.58rem] font-bold text-marigold-deep">Carried forward</span>}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function Slider({ label, value, pct, color }: { label: string; value: string; pct: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs">
        <span className="font-semibold text-ink-soft">{label}</span>
        <span className="font-bold text-ink">{value}</span>
      </div>
      <div className="relative mt-2 h-2 rounded-full bg-sand">
        <motion.div className="h-full rounded-full" style={{ background: color }} initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }} transition={{ duration: 1.3, ease: EASE }} />
        <motion.span className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow" style={{ background: color }} initial={{ left: 0 }} whileInView={{ left: `${pct}%` }} viewport={{ once: true }} transition={{ duration: 1.3, ease: EASE }} />
      </div>
    </div>
  );
}

export function Planning() {
  return (
    <section id="planning" className="relative overflow-hidden bg-paper pb-24 pt-10 sm:pb-32">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <div>
            <Kicker>02 · Planning</Kicker>
            <h2 className="display mt-6 text-[clamp(2.3rem,5vw,4.3rem)] text-ink">
              <Words text="A plan that knows your exam date." hot={["plan"]} tone="teal" />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
                Tell it your NEET year, when you start, how many hours a day you can give and when you want to finish the syllabus. In about two minutes you have a week-by-week plan.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="mt-8 grid gap-3">
                {[
                  [CalendarCheck, "Week by week, Monday to Sunday", "Add chapters from any subject to a week and tick them off as you go."],
                  [ArrowRightLeft, "Nothing falls through the cracks", "Anything not finished by Sunday moves to the next week on its own."],
                  [BookOpen, "Material ready for every chapter", "Videos, notes, PDFs, slides, flashcards and practice questions for each chapter you plan."],
                  [Target, "Always know if you're on track", "Days left, chapters done and chapters a week you need — with a clear status."],
                ].map(([I, t, b]) => {
                  const Icon = I as typeof Target;
                  return (
                    <li key={t as string} className="flex gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-tint">
                        <Icon className="h-5 w-5 text-teal" />
                      </span>
                      <div>
                        <p className="font-bold text-ink">{t as string}</p>
                        <p className="text-sm text-ink-soft">{b as string}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>

          <div className="relative">
            <div aria-hidden className="absolute -inset-8 rounded-full bg-teal-bright/15 blur-[90px]" />
            {/* Track strip */}
            <Reveal>
              <div className="relative grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  ["Days left", "158", "to your target"],
                  ["Chapters done", "34", "this year"],
                  ["Per week", "≈ 3", "chapters needed"],
                  ["Status", "On track", ""],
                ].map(([k, v, s], i) => (
                  <div key={k} className={cn("rounded-2xl p-4", i === 3 ? "bg-good text-white" : "border border-line bg-white")}>
                    <p className={cn("text-[0.68rem] font-semibold", i === 3 ? "text-white/80" : "text-ink-soft")}>{k}</p>
                    <p className={cn("display mt-1 text-2xl", i === 3 ? "" : "text-ink")}>{v}</p>
                    {s && <p className="text-[0.65rem] text-ink-soft">{s}</p>}
                    {i === 3 && <p className="text-[0.65rem] text-white/80">keep this pace</p>}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative mt-3 rounded-[1.8rem] border border-line bg-white p-4 shadow-[0_40px_80px_-40px_rgb(14_94_90/0.45)] sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <p className="display text-xl text-ink">My plan</p>
                  <span className="flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink-soft">
                    <Clock className="h-3.5 w-3.5" /> Auto carry-forward on Sunday
                  </span>
                </div>
                <Board />
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="relative mt-3 grid gap-4 rounded-[1.8rem] border border-line bg-white p-5 sm:grid-cols-3 sm:p-6">
                <Slider label="Study hours a day" value="6 h" pct={42} color="#0e5e5a" />
                <Slider label="Syllabus / revision" value="80 / 20" pct={80} color="#f4a51c" />
                <Slider label="Biology share" value="50%" pct={50} color="#2f62c8" />
              </div>
              <p className="mt-2 text-center text-[0.65rem] text-ink-soft/70">Illustration · numbers are examples</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
