"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Bell, Camera, Check, ClipboardCheck, FolderHeart, MessageCircleQuestion, NotebookPen, Send, Sparkles } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/*
 * "Made for you" (Pro): personalised notes and tests a student asks for, made by
 * the expert team, and doubts an expert answers. Request statuses are the app's
 * own (Requested → Being made → Added). Items shown are illustrative.
 */

const FEED = [
  { icon: ClipboardCheck, kind: "Personalised test", title: "Rotational Motion · 25 questions", meta: "Hard · the chapters you picked", tone: "#5b3fc4", cta: "Take test" },
  { icon: NotebookPen, kind: "Personalised notes", title: "Lens formula: the sign rules, made simple", meta: "Written for the question you got wrong", tone: "#0e5e5a", cta: "Open" },
  { icon: MessageCircleQuestion, kind: "Doubt answered", title: "Why is ΔG negative here?", meta: "An expert replied, step by step", tone: "#c2410c", cta: "Read" },
  { icon: ClipboardCheck, kind: "Personalised test", title: "Chemical Bonding + Equilibrium · 40 Qs", meta: "Medium · ready for this weekend", tone: "#2f62c8", cta: "Take test" },
  { icon: NotebookPen, kind: "Personalised notes", title: "Mendelian ratios: one-page summary", meta: "Explained the way you asked", tone: "#d98a06", cta: "Open" },
];

const STATUSES = ["Requested", "Being made", "Added"] as const;

const DOES = [
  { icon: NotebookPen, t: "Notes made for you", b: "Pick a chapter, name the topic that confuses you, and get notes explained your way." },
  { icon: ClipboardCheck, t: "Tests made for you", b: "Choose the chapters, 5 to 180 questions, and the difficulty. A test built for you alone." },
  { icon: Camera, t: "Doubts, answered by an expert", b: "Type it or snap a photo. Get a worked answer in seconds, and an expert whenever you need more." },
  { icon: FolderHeart, t: "All in one place", b: "Notes land in Learn, tests land in Tests, and you're told the moment they're ready." },
];

const STEPS = [
  { n: "1", t: "Ask in a minute", b: "One short form: subject, chapter, and anything the expert should know." },
  { n: "2", t: "Our experts make it", b: "Watch it go from Requested to Being made. No back-and-forth needed." },
  { n: "3", t: "It's ready for you", b: "You get a notification, and it's waiting in your app to open and study." },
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
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-marigold text-ink">
          <Sparkles className="h-6 w-6" />
        </span>
        <div>
          <p className="font-bold text-white">Made for you</p>
          <p className="text-xs text-on-dark-muted">Only for you · built on what you find hard</p>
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

/** A request moving through the app's three statuses, on a loop. */
function Request() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setS((x) => (x + 1) % (STATUSES.length + 1)), 1700);
    return () => clearInterval(id);
  }, []);
  const at = Math.min(s, STATUSES.length - 1);
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#127a70] to-[#063f3b] p-6 sm:p-7">
      <div className="dots absolute inset-0 opacity-60" />
      <div className="relative flex items-center justify-between">
        <p className="mono text-white/70">Ask for personalised notes</p>
        <Send className="h-4 w-4 text-marigold" />
      </div>
      <div className="relative mt-4 grid gap-2 text-sm">
        {[
          ["Subject", "Physics"],
          ["Chapter", "Ray Optics"],
          ["Topic", "Lens formula sign rules"],
        ].map(([k, v]) => (
          <p key={k} className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-3 py-2">
            <span className="text-white/60">{k}</span>
            <span className="font-semibold text-white">{v}</span>
          </p>
        ))}
      </div>
      <div className="relative mt-5 flex items-center gap-2">
        {STATUSES.map((st, k) => (
          <div key={st} className="flex flex-1 items-center gap-2">
            <span
              className={cn(
                "grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold transition-colors duration-500",
                k < at || (k === at && at === STATUSES.length - 1) ? "bg-marigold text-ink" : k === at ? "bg-white text-teal" : "bg-white/15 text-white/50",
              )}
            >
              {k < at || (k === at && at === STATUSES.length - 1) ? <Check className="h-3.5 w-3.5" strokeWidth={3.5} /> : k + 1}
            </span>
            <span className={cn("text-xs font-bold transition-colors duration-500", k <= at ? "text-white" : "text-white/40")}>{st}</span>
          </div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={at === STATUSES.length - 1 ? "ready" : "wait"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="relative mt-4 flex items-center gap-2 text-xs text-white/80"
        >
          <Bell className="h-3.5 w-3.5 text-marigold" />
          {at === STATUSES.length - 1 ? "Ready! It's in your Personalised notes." : "You'll be notified when it's ready."}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export function MadeForYou() {
  return (
    <section id="made-for-you" className="grain relative overflow-hidden bg-[#05211f] py-24 text-on-dark sm:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="dots absolute inset-0 opacity-50" />
        <div className="drift-a absolute -left-40 -top-40 h-[50rem] w-[50rem] rounded-full bg-[radial-gradient(circle,#14a394_0%,transparent_62%)] opacity-40" />
        <div className="drift-b absolute -bottom-60 -right-40 h-[50rem] w-[50rem] rounded-full bg-[radial-gradient(circle,#f4a51c_0%,transparent_60%)] opacity-30" />
      </div>

      <div className="wrap relative">
        <div className="mx-auto max-w-4xl text-center">
          <Kicker dark className="justify-center">
            05 · Made for you
          </Kicker>
          <h2 className="display mt-6 text-[clamp(2.6rem,6.4vw,5.6rem)]">
            <Words text="Help made for you. Aimed at your weak spots." hot={["you.", "weak", "spots."]} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-on-dark-muted sm:text-xl">
              Stuck on a topic? Ask for notes explained your way. Want to master a tricky chapter? Ask for a test built just for you. Our expert team makes it, and answers your doubts step by step.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={site.pricing} className="group inline-flex items-center gap-2.5 rounded-2xl bg-marigold px-7 py-4 font-bold text-ink shadow-[0_24px_60px_-14px_rgb(244_165_28/0.75)] transition-transform hover:-translate-y-0.5">
                Go Pro <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
              <span className="inline-flex items-center gap-2 rounded-2xl border border-white/15 px-5 py-4 text-sm font-semibold text-on-dark-muted">
                <Sparkles className="h-4 w-4 text-marigold" /> Included in Pro
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <Feed />
            <p className="mt-2 text-center text-[0.65rem] text-white/30">Illustration · examples of what students receive</p>
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={0.1}>
              <Request />
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-[2rem] bg-white p-6 text-ink sm:p-7">
                <p className="mono text-teal">Ask for a personalised test</p>
                <div className="mt-3 flex flex-wrap gap-2 text-sm font-semibold">
                  {["Laws of Motion", "Work, Energy & Power", "Gravitation"].map((c) => (
                    <span key={c} className="rounded-full bg-teal-tint px-3 py-1.5 text-teal">
                      {c}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                  <span className="text-ink-soft">
                    <span className="font-bold text-ink">30</span> questions · <span className="font-bold text-ink">Hard</span>
                  </span>
                  <span className="rounded-lg bg-teal px-4 py-2 font-bold text-white">Send request</span>
                </div>
                <p className="mt-3 text-xs text-ink-soft">A test on exactly the chapters you want to get better at.</p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-20">
          <Reveal>
            <h3 className="display text-center text-[clamp(1.9rem,3.6vw,3rem)]">
              Everything that&apos;s <span className="gold-text">made for you</span>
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

        <Reveal delay={0.1}>
          <div className="mt-16 grid grid-cols-1 gap-6 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:grid-cols-[0.8fr_2.2fr] lg:items-center">
            <div>
              <p className="mono text-marigold">How it works</p>
              <p className="display mt-2 text-3xl">Ask. We make it. You ace it.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {STEPS.map((m) => (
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
