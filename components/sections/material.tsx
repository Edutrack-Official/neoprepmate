"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpenCheck, CirclePlay, ClipboardCheck, FileText, Layers, NotebookPen, Presentation } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { free } from "@/lib/site";
import { cn } from "@/lib/utils";

const KINDS = [
  { icon: CirclePlay, t: "Video lessons", b: "Clear explanations you can watch, pause and rewatch" },
  { icon: NotebookPen, t: "Notes", b: "Crisp chapter notes to read and revise" },
  { icon: FileText, t: "PDFs", b: "Reference material, page by page" },
  { icon: Presentation, t: "Slides", b: "The key ideas of the chapter at a glance" },
  { icon: Layers, t: "Flashcards", b: "Key facts that come back before you forget" },
  { icon: ClipboardCheck, t: "Practice & test", b: "Questions with explanations, then a chapter test" },
];

const CHAPTERS = [
  { s: "Biology", c: "#2f62c8", t: "Biomolecules" },
  { s: "Physics", c: "#d98a06", t: "Laws of Motion" },
  { s: "Chemistry", c: "#0e5e5a", t: "Chemical Bonding" },
];

export function Material() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % CHAPTERS.length), 3200);
    return () => clearInterval(id);
  }, []);
  const ch = CHAPTERS[i];

  return (
    <section id="learn" className="relative z-20 -mt-10 rounded-t-[2.5rem] bg-paper pb-20 pt-16 sm:rounded-t-[3.5rem] sm:pt-20">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-white p-6 shadow-[0_50px_100px_-60px_rgb(14_94_90/0.5)] sm:p-10 lg:p-14">
          <div aria-hidden className="dots-ink pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_85%_20%,black,transparent_60%)]" />
          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <Kicker>Learn</Kicker>
              <h2 className="display mt-6 text-[clamp(2.2rem,4.6vw,4rem)] text-ink">
                <Words text="Videos and material for every chapter. All ready for you." hot={["every", "chapter."]} tone="teal" />
              </h2>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
                  Every chapter of Physics, Chemistry and Biology now comes with its own video lessons and study material. No hunting for notes or the right video: the moment a chapter is in your plan, everything you need to master it is right there.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {["Every chapter covered", "In NEET syllabus order", `First ${free.chaptersPerSubject} chapters of each subject free`].map((t) => (
                    <span key={t} className="inline-flex items-center gap-2 rounded-full bg-teal-tint px-4 py-2 text-sm font-bold text-teal">
                      <BookOpenCheck className="h-4 w-4" /> {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Chapter card */}
            <Reveal delay={0.1}>
              <div className="rounded-[2rem] border border-line bg-paper p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <AnimatePresence mode="wait">
                    <motion.div key={ch.t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: EASE }}>
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em]" style={{ color: ch.c }}>
                        {ch.s} · Chapter
                      </p>
                      <p className="display text-3xl text-ink">{ch.t}</p>
                    </motion.div>
                  </AnimatePresence>
                  <div className="flex gap-1.5">
                    {CHAPTERS.map((c, k) => (
                      <button key={c.t} onClick={() => setI(k)} aria-label={c.s} className={cn("h-2 rounded-full transition-all duration-500", k === i ? "w-8" : "w-2 bg-line")} style={k === i ? { background: c.c } : undefined} />
                    ))}
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {KINDS.map((k, n) => (
                    <motion.div
                      key={`${ch.t}-${k.t}`}
                      initial={{ opacity: 0, y: 16, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5, delay: n * 0.06, ease: EASE }}
                      className={cn("group rounded-2xl border border-line bg-white p-3.5 transition-shadow hover:shadow-[0_20px_40px_-25px_rgb(14_94_90/0.5)]")}
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" style={{ background: `${ch.c}1a` }}>
                        <k.icon className="h-5 w-5" style={{ color: ch.c }} />
                      </span>
                      <p className="mt-3 font-bold text-ink">{k.t}</p>
                      <p className="mt-0.5 text-xs leading-snug text-ink-soft">{k.b}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
