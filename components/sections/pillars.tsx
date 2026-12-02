"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, BarChart3, CalendarCheck, CirclePlay, ClipboardCheck, RefreshCcw, Sparkles } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { scrollToId } from "@/lib/scroll";

export const PILLARS = [
  { id: "learn", no: "01", icon: CirclePlay, title: "Learn", line: "Video lessons, notes, PDFs, slides and flashcards for every chapter of Physics, Chemistry and Biology.", tone: "#c2410c", tint: "#fbe9e1", badge: "Every chapter" },
  { id: "planning", no: "02", icon: CalendarCheck, title: "Planning", line: "A NEET plan built around your exam date and hours, that carries unfinished chapters forward on its own.", tone: "#0e5e5a", tint: "#e3efed" },
  { id: "tests", no: "03", icon: ClipboardCheck, title: "Tests", line: "Chapter tests to full 180-question mocks in the real NEET pattern, with rank and every answer explained.", tone: "#5b3fc4", tint: "#eee9ff" },
  { id: "revision", no: "04", icon: RefreshCcw, title: "Revision", line: "Every mistake comes back until you get it right, and every one you clear earns you points.", tone: "#1f8a5c", tint: "#e2f3ea" },
  { id: "made-for-you", no: "05", icon: Sparkles, title: "Made for you", line: "Notes and tests made on the chapters you find hard, and an expert who answers your doubts step by step.", tone: "#d98a06", tint: "#fdefd3", badge: "Most personal" },
  { id: "analytics", no: "06", icon: BarChart3, title: "Analytics", line: "Syllabus, tests, revision and consistency: four clear numbers, plus the chapters to focus on next.", tone: "#2f62c8", tint: "#e3ebfb" },
];

export function Pillars() {
  return (
    <section id="features" className="relative z-20 overflow-hidden rounded-t-[2.5rem] bg-paper pb-20 pt-24 sm:rounded-t-[3.5rem] sm:pb-24 sm:pt-28">
      <div aria-hidden className="dots-ink pointer-events-none absolute inset-0 [mask-image:linear-gradient(180deg,black,transparent_70%)]" />
      <div className="wrap relative">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker>What NeoPrepMate does</Kicker>
            <h2 className="display mt-6 max-w-4xl text-[clamp(2.3rem,5vw,4.3rem)] text-ink">
              <Words text="Six things every NEET aspirant needs. All in one place." hot={["Six"]} tone="teal" />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-ink-soft">Great lessons for every chapter, inside a system that tells you what to study, checks you on it, brings back what you miss and shows how far you've come.</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p, i) => (
            <motion.a
              key={p.id}
              href={`#${p.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(p.id);
              }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
              whileHover={{ y: -8 }}
              className={`group relative flex flex-col overflow-hidden rounded-[1.8rem] border p-6 transition-shadow duration-500 hover:shadow-[0_40px_70px_-35px_rgb(14_94_90/0.5)] ${p.id === "made-for-you" ? "border-transparent bg-night text-on-dark ring-2 ring-marigold" : "border-line bg-white"}`}
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={{ background: p.tone }} />
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110" style={{ background: p.tint }}>
                  <p.icon className="h-6 w-6" style={{ color: p.tone }} />
                </span>
                {p.badge ? (
                  <span className={`rounded-full px-2.5 py-1 text-[0.65rem] font-bold ${p.id === "made-for-you" ? "bg-marigold text-ink" : "bg-signal/10 text-signal"}`}>{p.badge}</span>
                ) : (
                  <span className="font-mono text-xs text-ink-soft/50">{p.no}</span>
                )}
              </div>
              <h3 className={`display mt-8 text-[1.9rem] ${p.id === "made-for-you" ? "text-white" : "text-ink"}`}>{p.title}</h3>
              <p className={`mt-2 flex-1 text-sm leading-relaxed ${p.id === "made-for-you" ? "text-on-dark-muted" : "text-ink-soft"}`}>{p.line}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold" style={{ color: p.id === "made-for-you" ? "#f4a51c" : p.tone }}>
                See how <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
