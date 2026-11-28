"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarRange,
  Check,
  ClipboardCheck,
  FileText,
  ListChecks,
  MessageCircle,
  NotebookPen,
  PlayCircle,
  Sparkles,
  Target,
  UserRound,
  Video,
  Wand2,
} from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/* What lands in a student's "From your mentor" feed (illustrative items). */
const FEED = [
  { icon: ClipboardCheck, kind: "Test, made for you", title: "Rotational Motion · 25 questions", meta: "Built from your last two mock mistakes", tone: "#5b3fc4", cta: "Take test" },
  { icon: NotebookPen, kind: "Notes", title: "Torque & moment of inertia — quick notes", meta: "Written for the questions you got wrong", tone: "#0e5e5a", cta: "Open" },
  { icon: PlayCircle, kind: "Link", title: "Rolling motion — a video worth watching", meta: "Picked for you before Thursday's call", tone: "#c2410c", cta: "Open" },
  { icon: FileText, kind: "Material", title: "Equilibrium practice sheet", meta: "40 graded questions, easy to hard", tone: "#2f62c8", cta: "Open" },
  { icon: ListChecks, kind: "Show you've got it", title: "5-question check · pass mark 4", meta: "No clock. Just prove it.", tone: "#d98a06", cta: "Start" },
];

const DOES = [
  { icon: ClipboardCheck, t: "Personalised tests", b: "Tests your mentor assigns from your weak chapters — not the same paper everyone gets." },
  { icon: NotebookPen, t: "Notes & material for you", b: "Notes, practice sheets and useful links, sent to you alone, when you need them." },
  { icon: CalendarRange, t: "Plans your week", b: "Learn, practise, mistakes and test tasks, every week. You tick them off; they follow up." },
  { icon: Video, t: "A video call every week", b: "30 minutes, at a time you agree. They've already seen your plan, tests and revision." },
  { icon: MessageCircle, t: "Answers within a day", b: "Ask anything in your thread. Test coming up? Mark it urgent for a reply within 12 hours." },
  { icon: Target, t: "Plan changes, your call", b: "They suggest moving chapters or your target date. Nothing changes until you accept." },
  { icon: Wand2, t: "New lessons, on request", b: "Stuck on a topic no lesson covers well? Your mentor asks the academic team to make one." },
  { icon: Sparkles, t: "Monthly test & report", b: "A test on what you studied this month, then a report: what went well, what's still hard, what's next." },
];

const MATCH = [
  { n: "1", t: "Tell us about you", b: "Subjects you need help with, when you study, your goal and anything your mentor should know." },
  { n: "2", t: "We match your mentor", b: "On the language you're comfortable in, then the subjects you need." },
  { n: "3", t: "Your first week begins", b: "Your mentor plans the week, sends what you need and sets your weekly call." },
];

function Feed() {
  const [n, setN] = useState(2);
  useEffect(() => {
    const id = setInterval(() => setN((x) => (x >= FEED.length ? 2 : x + 1)), 1900);
    return () => clearInterval(id);
  }, []);
  const items = FEED.slice(0, n).reverse();
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b2a27] p-5 shadow-[0_50px_100px_-40px_rgb(0_0_0/0.8)] sm:p-6">
      <div className="flex items-center gap-3">
        <span className="display grid h-12 w-12 place-items-center rounded-2xl bg-marigold text-xl text-ink">MS</span>
        <div>
          <p className="font-bold text-white">From your mentor</p>
          <p className="text-xs text-on-dark-muted">Only for you · not shared with anyone else</p>
        </div>
        <span className="ml-auto flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-white">
          <span className="relative flex h-2 w-2">
            <span className="pulse-ring absolute inset-0 rounded-full bg-[#7fe3d6]" />
            <span className="relative h-2 w-2 rounded-full bg-[#7fe3d6]" />
          </span>
          {n} new
        </span>
      </div>
      <div className="relative mt-5 grid gap-2.5" style={{ minHeight: "22.5rem" }}>
        <AnimatePresence initial={false}>
          {items.map((it) => (
            <motion.div
              key={it.title}
              layout
              initial={{ opacity: 0, y: -24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex items-center gap-3 rounded-2xl bg-white p-3.5 text-ink"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl" style={{ background: `${it.tone}1a` }}>
                <it.icon className="h-5 w-5" style={{ color: it.tone }} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em]" style={{ color: it.tone }}>
                  {it.kind}
                </p>
                <p className="truncate text-sm font-bold">{it.title}</p>
                <p className="truncate text-xs text-ink-soft">{it.meta}</p>
              </div>
              <span className="hidden shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold text-white sm:block" style={{ background: it.tone }}>
                {it.cta}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Mentor() {
  return (
    <section id="mentoring" className="grain relative overflow-hidden bg-[#05211f] py-24 text-on-dark sm:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="dots absolute inset-0 opacity-50" />
        <div className="drift-a absolute -left-40 -top-40 h-[50rem] w-[50rem] rounded-full bg-[radial-gradient(circle,#14a394_0%,transparent_62%)] opacity-40" />
        <div className="drift-b absolute -bottom-60 -right-40 h-[50rem] w-[50rem] rounded-full bg-[radial-gradient(circle,#f4a51c_0%,transparent_60%)] opacity-30" />
      </div>

      <div className="wrap relative">
        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <Kicker dark className="justify-center">
            04 · Mentoring
          </Kicker>
          <h2 className="display mt-6 text-[clamp(2.6rem,6.4vw,5.6rem)]">
            <Words text="Your own NEET mentor. Preparing you, personally." hot={["mentor.", "personally."]} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-on-dark-muted sm:text-xl">
              A real person — not a chatbot — who knows your plan, your test scores and your weak chapters, and builds your preparation around them: personalised tests, notes and material, every week.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={site.pricing} className="group inline-flex items-center gap-2.5 rounded-2xl bg-marigold px-7 py-4 font-bold text-ink shadow-[0_24px_60px_-14px_rgb(244_165_28/0.75)] transition-transform hover:-translate-y-0.5">
                Get a mentor <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
              <span className="inline-flex items-center gap-2 rounded-2xl border border-white/15 px-5 py-4 text-sm font-semibold text-on-dark-muted">
                <UserRound className="h-4 w-4 text-marigold" /> On the Mentor + Pro plan
              </span>
            </div>
          </Reveal>
        </div>

        {/* Feed + call */}
        <div className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <Feed />
            <p className="mt-2 text-center text-[0.65rem] text-white/30">Illustration · examples of what a mentor sends</p>
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#127a70] to-[#063f3b] p-6 sm:p-7">
                <div className="dots absolute inset-0 opacity-60" />
                <div className="relative flex items-center justify-between">
                  <p className="mono text-white/70">Weekly connect</p>
                  <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold">Thu · 7:00 pm</span>
                </div>
                <p className="display relative mt-3 text-3xl">30 minutes, every week.</p>
                <div className="relative mt-4 grid gap-2 text-sm">
                  {["This week's plan — 3 of 4 chapters done", "Last mock — Physics needs work", "Oops zone — 14 mistakes waiting"].map((x) => (
                    <p key={x} className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
                      <Check className="h-4 w-4 text-marigold" strokeWidth={3} /> {x}
                    </p>
                  ))}
                </div>
                <p className="relative mt-3 text-xs text-white/70">Your mentor reviews all of this before the call.</p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-[2rem] bg-white p-6 text-ink sm:p-7">
                <p className="mono text-teal">Suggested change</p>
                <p className="mt-2 font-semibold leading-snug">Move &ldquo;Thermodynamics&rdquo; to Week 6 and add &ldquo;Laws of Motion&rdquo; revision this week.</p>
                <div className="mt-4 flex gap-2 text-sm font-bold">
                  <span className="rounded-lg bg-teal px-4 py-2 text-white">Accept</span>
                  <span className="rounded-lg border border-line px-4 py-2">Not now</span>
                </div>
                <p className="mt-2 text-xs text-ink-soft">Nothing changes in your plan until you accept.</p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* What your mentor does */}
        <div className="mt-20">
          <Reveal>
            <h3 className="display text-center text-[clamp(1.9rem,3.6vw,3rem)]">
              Everything your mentor does <span className="gold-text">for you</span>
            </h3>
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DOES.map((d, i) => (
              <motion.div
                key={d.t}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                transition={{ duration: 0.9, delay: (i % 4) * 0.07, ease: EASE }}
                whileHover={{ y: -6 }}
                className={cn("group rounded-[1.6rem] border p-5 transition-colors", i < 2 ? "border-marigold/50 bg-marigold/10" : "border-white/10 bg-white/[0.04] hover:border-white/25")}
              >
                <span className={cn("grid h-11 w-11 place-items-center rounded-xl", i < 2 ? "bg-marigold text-ink" : "bg-white/10 text-marigold")}>
                  <d.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-bold text-white">{d.t}</p>
                <p className="mt-1 text-sm leading-relaxed text-on-dark-muted">{d.b}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* How matching works */}
        <Reveal delay={0.1}>
          <div className="mt-16 grid grid-cols-1 gap-6 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:grid-cols-[0.8fr_2.2fr] lg:items-center">
            <div>
              <p className="mono text-marigold">How you get your mentor</p>
              <p className="display mt-2 text-3xl">Matched to you, not assigned at random.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {MATCH.map((m) => (
                <div key={m.n} className="relative rounded-2xl bg-white/5 p-5">
                  <span className="display text-4xl text-marigold">{m.n}</span>
                  <p className="mt-2 font-bold text-white">{m.t}</p>
                  <p className="mt-1 text-sm text-on-dark-muted">{m.b}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
