"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, CalendarDays, Captions, FileText, Layers, PlayCircle, Presentation } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

function Card({ className, children, delay = 0, dark = false }: { className?: string; children: React.ReactNode; delay?: number; dark?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 1, delay, ease: EASE }}
      whileHover={{ y: -6 }}
      className={cn(
        "group relative overflow-hidden rounded-[2rem] border p-6 transition-shadow duration-500 sm:p-8",
        dark ? "border-white/10 bg-night text-on-dark" : "border-line bg-white hover:shadow-[0_40px_80px_-40px_rgb(14_94_90/0.45)]",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

function Label({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={cn("mono", dark ? "text-marigold" : "text-teal")}>{children}</p>;
}

/** Live days-to-NEET counter (NEET's usual first-Sunday-of-May date until NTA announces). */
function Countdown() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    let y = now.getFullYear();
    const firstSundayOfMay = (yr: number) => {
      const d = new Date(Date.UTC(yr, 4, 1, 3, 30));
      d.setUTCDate(1 + ((7 - d.getUTCDay()) % 7));
      return d;
    };
    let t = firstSundayOfMay(y);
    if (t.getTime() < now.getTime()) t = firstSundayOfMay(++y);
    setDays(Math.ceil((t.getTime() - now.getTime()) / 86400000));
  }, []);
  return (
    <p className="display mt-4 text-[clamp(4rem,9vw,6.5rem)] leading-none">
      <span className="gold-text">{days ?? "—"}</span>
      <span className="ml-2 text-2xl text-on-dark-muted">days</span>
    </p>
  );
}

export function Bento() {
  return (
    <section className="relative bg-paper pb-24 pt-24 sm:pb-32 sm:pt-32">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker>And everything around it</Kicker>
            <h2 className="display mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.6rem)] text-ink">
              <Words text="Everything else that keeps you going." hot={["going."]} tone="teal" />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-ink-soft">Physics, Chemistry and Biology for Class 11, Class 12 and repeaters — planned, practised, tested and revised in one place.</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-6">

          {/* Countdown */}
          <Card dark className="md:col-span-2">
            <div className="dots absolute inset-0 opacity-50" />
            <div className="relative">
              <Label dark>
                <CalendarDays className="mr-1 inline h-3.5 w-3.5" /> NEET countdown
              </Label>
              <Countdown />
              <p className="mt-3 text-sm text-on-dark-muted">Counted to NEET&apos;s usual day until NTA announces the date. The app tells you every morning — and what to do today.</p>
            </div>
          </Card>

          {/* Learn */}
          <Card className="md:col-span-4" delay={0.05}>
            <Label>Learn</Label>
            <h3 className="display mt-3 text-3xl text-ink">Every chapter, in order.</h3>
            <p className="mt-3 text-ink-soft">Video lessons, notes, PDFs, slides and flashcards, now ready for every chapter.</p>
            <div className="mt-5 grid grid-cols-2 gap-2 text-sm font-semibold sm:grid-cols-3">
              {[
                [PlayCircle, "Video lessons"],
                [FileText, "Notes & PDFs"],
                [Presentation, "Slides"],
                [Layers, "Flashcards"],
                [Captions, "Practice questions"],
                [BookOpen, "Chapter tests"],
              ].map(([I, t]) => {
                const Icon = I as typeof PlayCircle;
                return (
                  <span key={t as string} className="flex items-center gap-2 rounded-xl bg-teal-tint px-3 py-2.5 text-teal">
                    <Icon className="h-4 w-4" /> {t as string}
                  </span>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-ink-soft">Every chapter is laid out in order, so you always know what to read, watch and practise next.</p>
          </Card>




          {/* Mini cards */}
          {[
            { icon: BookOpen, t: "Past NEET papers", b: "Real papers, real timing." },
            { icon: Layers, t: "Bookmarks", b: "Save any question with your own note and come back to it any time." },
            { icon: FileText, t: "Report a question", b: "A subject teacher reads every report. Keys get fixed." },
          ].map((m, k) => (
            <Card key={m.t} className="md:col-span-2" delay={k * 0.06}>
              <m.icon className="h-7 w-7 text-marigold-deep" strokeWidth={1.8} />
              <h3 className="mt-4 text-lg font-bold text-ink">{m.t}</h3>
              <p className="mt-1 text-sm text-ink-soft">{m.b}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
