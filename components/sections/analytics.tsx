"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const RINGS = [
  { k: "Syllabus", v: 0.62, c: "#0e5e5a", s: "of chapters done" },
  { k: "Tests", v: 0.74, c: "#2f62c8", s: "average score" },
  { k: "Revision", v: 0.48, c: "#5b3fc4", s: "mistakes cleared" },
  { k: "Consistency", v: 0.86, c: "#f4a51c", s: "plan done in-week" },
];

/* score trend vs class average (illustrative) */
const ME = [52, 56, 54, 61, 63, 60, 67, 71, 69, 74];
const AVG = [55, 54, 56, 57, 56, 58, 57, 59, 58, 60];
const path = (arr: number[]) => arr.map((v, i) => `${i === 0 ? "M" : "L"}${(i / (arr.length - 1)) * 300} ${120 - (v - 40) * 2.6}`).join(" ");

function Trend() {
  return (
    <svg viewBox="-6 -6 312 132" className="h-auto w-full overflow-visible">
      {[0, 1, 2, 3].map((g) => (
        <line key={g} x1="0" x2="300" y1={g * 40} y2={g * 40} stroke="#e4ded2" strokeWidth="1" />
      ))}
      <motion.path d={path(AVG)} fill="none" stroke="#4a535b" strokeWidth="2" strokeDasharray="5 5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }} />
      <motion.path d={`${path(ME)} L300 126 L0 126 Z`} fill="url(#g)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 1 }} />
      <motion.path d={path(ME)} fill="none" stroke="#0e5e5a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: EASE }} />
      <motion.circle cx="300" cy={120 - (74 - 40) * 2.6} r="6" fill="#f4a51c" stroke="#fff" strokeWidth="3" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.8 }} />
      <defs>
        <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#14a394" stopOpacity="0.28" />
          <stop offset="1" stopColor="#14a394" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Analytics() {
  return (
    <section id="analytics" className="relative overflow-hidden bg-sand py-24 sm:py-32">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker>05 · Analytics</Kicker>
            <h2 className="display mt-6 max-w-4xl text-[clamp(2.3rem,5vw,4.3rem)] text-ink">
              <Words text="Know exactly where you stand." hot={["exactly"]} tone="teal" />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-ink-soft">Four honest indicators, tracked separately — never blended into one vague score. Then the detail: subject by subject, chapter by chapter, week by week.</p>
          </Reveal>
        </div>

        {/* four indicators */}
        <div className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {RINGS.map((r, i) => (
            <motion.div key={r.k} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }} className="flex flex-col items-start gap-3 rounded-[1.6rem] border border-line bg-white p-5 sm:flex-row sm:items-center sm:gap-4">
              <div className="relative h-20 w-20 shrink-0">
                <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="#f2eee5" strokeWidth="4" />
                  <motion.circle cx="18" cy="18" r="15" fill="none" stroke={r.c} strokeWidth="4" strokeLinecap="round" pathLength={1} initial={{ pathLength: 0 }} whileInView={{ pathLength: r.v }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.2 + i * 0.1, ease: EASE }} />
                </svg>
                <span className="display absolute inset-0 grid place-items-center text-lg text-ink">{Math.round(r.v * 100)}%</span>
              </div>
              <div>
                <p className="display text-xl text-ink">{r.k}</p>
                <p className="text-xs text-ink-soft">{r.s}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div className="h-full rounded-[1.8rem] border border-line bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="mono text-teal">Your test scores</p>
                  <p className="mt-1 flex items-center gap-2 font-bold text-good">
                    <TrendingUp className="h-4 w-4" /> Going up. Keep the pace.
                  </p>
                </div>
                <div className="flex rounded-full bg-sand p-1 text-xs font-bold">
                  {["30d", "90d", "All"].map((t, i) => (
                    <span key={t} className={cn("rounded-full px-3 py-1", i === 1 ? "bg-white text-ink shadow-sm" : "text-ink-soft")}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <Trend />
              </div>
              <div className="mt-2 flex gap-5 text-xs text-ink-soft">
                <span className="flex items-center gap-2">
                  <span className="h-1 w-5 rounded bg-teal" /> You
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-0 w-5 border-t-2 border-dashed border-ink-soft" /> Class average
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-3">
            <Reveal delay={0.1}>
              <div className="rounded-[1.8rem] border border-line bg-white p-6">
                <p className="mono text-signal">Fix first</p>
                <p className="mt-1 text-sm text-ink-soft">Your weakest chapters, worked out for you</p>
                <div className="mt-4 grid gap-2.5">
                  {[
                    ["Rotational Motion", 48, "#d98a06"],
                    ["Chemical Equilibrium", 55, "#0e5e5a"],
                    ["Human Reproduction", 58, "#2f62c8"],
                  ].map(([c, v, col], i) => (
                    <div key={c as string}>
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold text-ink">{c}</span>
                        <span className="font-bold text-signal">{v}%</span>
                      </div>
                      <div className="mt-1 h-2 overflow-hidden rounded-full bg-sand">
                        <motion.div className="h-full rounded-full" style={{ background: col as string }} initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: EASE }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-[1.8rem] bg-night p-6 text-on-dark">
                <p className="mono text-marigold">Worth noticing</p>
                <p className="mt-2 font-semibold leading-snug">You changed 4 right answers to wrong in the last mock. Trust your first read more often.</p>
                <p className="mt-3 text-xs text-on-dark-muted">Also: questions most others got right, running out of time, rushed answers, and your median seconds per question.</p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {[
              ["Subject dashboards", "Chapters done, tests taken, average and best % for Physics, Chemistry and Biology."],
              ["Right · wrong · blank", "Every test broken down by subject, chapter and topic — with the time you took."],
              ["42-day heat map", "Chapters completed day by day, and the items you missed or carried."],
            ].map(([t, b]) => (
              <div key={t} className="rounded-[1.4rem] border border-line bg-white p-5">
                <p className="font-bold text-ink">{t}</p>
                <p className="mt-1 text-sm text-ink-soft">{b}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-[0.65rem] text-ink-soft/70">Illustration · numbers are examples</p>
        </Reveal>
      </div>
    </section>
  );
}
