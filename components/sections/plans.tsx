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
    blurb: "Build the daily habit, with nothing to pay.",
    cta: "Create free account",
    points: [
      "Today's 20 and unlimited practice, every day",
      `First ${free.chaptersPerSubject} chapters of each subject in full: videos, notes, PDFs & flashcards`,
      `${free.ownTestsPerWeek} test of your own a week`,
      `${free.mocksPerMonth} full mock with rank a month`,
      "All Reels and revision zones",
      "Your NEET plan and weekly board",
      "Full progress report, streaks & League",
    ],
  },
  {
    name: "Plus",
    tag: "Every chapter",
    blurb: "The whole syllabus, open. Study at your own pace.",
    cta: "Get Plus",
    points: [
      "Everything in Free, plus:",
      "Every chapter: all videos, notes, PDFs, slides & flashcards",
      "Chapter tests for every chapter",
      "Unlimited tests of your own, any length (5–180 Qs)",
      "Weekly full mocks with your rank",
      "Doubts answered step by step (limited)",
    ],
  },
  {
    name: "Pro",
    tag: "Recommended",
    blurb: "Everything in Plus, and help made for you.",
    cta: "Go Pro",
    featured: true,
    points: [
      "Everything in Plus, plus:",
      "Notes made for you on the topics you find hard",
      "Tests made for you on the chapters you pick",
      "Doubts answered by an expert, step by step",
      "An expert team that knows your weak spots",
    ],
    why: "Best for results: help aimed at your own weak chapters, not just more material.",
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
            <Words text="Start free. Grow into Plus or Pro." hot={["free.", "Pro."]} tone="teal" />
          </h2>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">Free stays free. Upgrade whenever you like: Plus opens every chapter and unlimited tests, and Pro adds notes, tests and doubt help made just for you.</p>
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
              {p.why && (
                <p className="relative mt-6 rounded-2xl bg-white/[0.07] px-4 py-3 text-sm font-semibold text-marigold">{p.why}</p>
              )}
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
          <p className="mt-10 text-center text-sm text-ink-soft"><a href={site.pricing} className="font-bold text-teal underline-offset-4 hover:underline">See current prices →</a> · Prices include 18% GST · Website plans are paid once and never renew on their own · Full refund within 7 days.</p>
        </Reveal>
      </div>
    </section>
  );
}
