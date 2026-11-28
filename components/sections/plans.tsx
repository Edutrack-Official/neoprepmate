"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { free, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "Free",
    tag: "Start today",
    blurb: "Everything you need to build the daily habit.",
    cta: "Create free account",
    points: [
      `${free.perDay} practice questions, every day`,
      `First ${free.chaptersPerSubject} chapters of each subject, in full`,
      `${free.ownTestsPerWeek} test of your own a week`,
      `${free.mocksPerMonth} full mock with rank a month`,
      "All Reels, revision zones and flashcards",
      "Full progress report, streaks & League",
      "Your NEET plan and weekly board",
    ],
  },
  {
    name: "Pro",
    tag: "Everything unlocked",
    blurb: "Study on your own, with nothing locked.",
    cta: "Go Pro",
    points: ["Everything in Free, plus:", "Every chapter: all notes, PDFs, flashcards & links", "Unlimited practice and tests, any length (5–180 Qs)", "Weekly full mocks with rank", "Doubts answered, worked out step by step", "A teacher when the AI answer isn't enough"],
  },
  {
    name: "Mentor + Pro",
    tag: "Most support",
    blurb: "Pro, plus a human mentor who calls every week.",
    cta: "Get a mentor",
    featured: true,
    points: ["Everything in Pro, plus:", "Your own human mentor", "Personalised tests, notes & material", "A 30-minute video call every week", "Weekly tasks and plan suggestions", "Replies within a day (urgent: 12 hours)", "Monthly test and a monthly report"],
  },
];

export function Plans() {
  return (
    <section id="plans" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div aria-hidden className="dots-ink pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_60%)]" />
      <div className="wrap relative">
        <div className="mx-auto max-w-3xl text-center">
          <Kicker className="justify-center">Plans</Kicker>
          <h2 className="display mt-6 text-[clamp(2.4rem,5.4vw,4.6rem)] text-ink">
            <Words text="Free forever. Pro when you're ready." hot={["Free", "forever."]} tone="teal" />
          </h2>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">The free plan stays free. Upgrade any time for every chapter, unlimited tests, doubts — and a mentor.</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {PLANS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 1, delay: i * 0.1, ease: EASE }}
              className={cn(
                "relative flex flex-col overflow-hidden rounded-[2rem] border p-7 sm:p-8",
                p.featured ? "border-transparent bg-night text-on-dark shadow-[0_50px_100px_-40px_rgb(7_26_25/0.9)] lg:-my-4 lg:py-12" : "border-line bg-white",
              )}
            >
              {p.featured && (
                <>
                  <div className="dots absolute inset-0 opacity-40" />
                  <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-marigold/30 blur-[80px]" />
                </>
              )}
              <div className="relative flex items-center justify-between">
                <p className="display text-3xl">{p.name}</p>
                <span className={cn("rounded-full px-3 py-1 text-xs font-bold", p.featured ? "bg-marigold text-ink" : "bg-teal-tint text-teal")}>
                  {p.featured && <Sparkles className="mr-1 inline h-3 w-3" />}
                  {p.tag}
                </span>
              </div>
              <p className={cn("relative mt-2", p.featured ? "text-on-dark-muted" : "text-ink-soft")}>{p.blurb}</p>
              <ul className="relative mt-6 grid flex-1 content-start gap-2.5">
                {p.points.map((pt, k) => (
                  <li key={pt} className={cn("flex gap-2.5 text-sm", k === 0 && i > 0 ? "font-bold" : "")}>
                    {!(k === 0 && i > 0) && <Check className={cn("mt-0.5 h-4 w-4 shrink-0", p.featured ? "text-marigold" : "text-teal")} strokeWidth={3} />}
                    {pt}
                  </li>
                ))}
              </ul>
              <a
                href={i === 0 ? site.signUp : site.pricing}
                className={cn(
                  "group relative mt-8 inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 font-bold transition-transform hover:-translate-y-0.5",
                  p.featured ? "bg-marigold text-ink" : i === 0 ? "bg-teal text-white" : "border-2 border-ink text-ink",
                )}
              >
                {p.cta} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
            </motion.div>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-sm text-ink-soft"><a href={site.pricing} className="font-bold text-teal underline-offset-4 hover:underline">See current prices →</a> · Prices include 18% GST. Website plans are paid once and never auto-renew · 7-day full refund · Free-plan limits as set today.</p>
        </Reveal>
      </div>
    </section>
  );
}
