"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Clock, RotateCcw, X } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { demoQuestions, points, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const TONE: Record<string, string> = { Biology: "#2f62c8", Physics: "#d98a06", Chemistry: "#0e5e5a" };

export function TryQuestion() {
  const [qi, setQi] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [secs, setSecs] = useState(0);
  const [score, setScore] = useState(0);
  const q = demoQuestions[qi];
  const right = checked && pick === q.answer;

  useEffect(() => {
    if (checked) return;
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [checked, qi]);

  const reset = (n: number) => {
    setQi(n);
    setPick(null);
    setChecked(false);
    setSecs(0);
  };
  const check = () => {
    if (pick === null || checked) return;
    setChecked(true);
    setScore((s) => s + 1 + (pick === q.answer ? 1 : 0));
  };

  // Keyboard, like the app: 1–4 / A–D to pick, Enter to check.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input,textarea")) return;
      const box = document.getElementById("try-card");
      if (!box) return;
      const r = box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const k = e.key.toLowerCase();
      const idx = "1234".indexOf(k) >= 0 ? "1234".indexOf(k) : "abcd".indexOf(k);
      if (idx >= 0 && !checked) setPick(idx);
      if (k === "enter") checked ? reset((qi + 1) % demoQuestions.length) : check();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  return (
    <section id="try" className="relative overflow-hidden bg-paper pb-12 pt-24 sm:pb-16 sm:pt-32">
      <div aria-hidden className="dots-ink pointer-events-none absolute inset-0 [mask-image:linear-gradient(180deg,black,transparent_60%)]" />
      <div className="wrap relative grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <div>
          <Kicker>Try it right here</Kicker>
          <h2 className="display mt-6 text-[clamp(2.4rem,5.4vw,4.6rem)] text-ink">
            <Words text="Go on. Answer one." hot={["one."]} tone="teal" />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
              This is how practice feels in the app: one question at a time, a clock that counts your seconds, the explanation the moment you answer — and points for effort,
              not just marks.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-8 grid max-w-md grid-cols-2 gap-2.5">
              {points.map((p) => (
                <li key={p.what} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3">
                  <span className="display text-2xl text-teal">{p.v}</span>
                  <span className="text-sm leading-tight text-ink-soft">{p.what}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">Marks never earn points. Showing up does.</p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div id="try-card" className="relative rounded-[2rem] border border-line bg-white p-5 shadow-[0_40px_90px_-40px_rgb(14_94_90/0.45)] sm:p-8">
            <div aria-hidden className="absolute -inset-px -z-10 rounded-[2rem] bg-gradient-to-br from-teal-bright/30 via-transparent to-marigold/30 blur-xl" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-1.5">
                {demoQuestions.map((d, i) => (
                  <button
                    key={d.subject}
                    onClick={() => reset(i)}
                    className={cn("rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors", i === qi ? "text-white" : "bg-sand text-ink-soft hover:text-ink")}
                    style={i === qi ? { background: TONE[d.subject] } : undefined}
                  >
                    {d.subject}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 font-mono text-xs font-medium text-teal">
                  <Clock className="h-3.5 w-3.5" /> 0:{String(secs).padStart(2, "0")}
                </span>
                <span className="rounded-full bg-marigold-tint px-3 py-1 font-mono text-xs font-medium text-marigold-deep">{score} pts</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={qi} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.45, ease: EASE }}>
                <p className="mono mt-7 text-ink-soft">{q.chapter}</p>
                <p className="mt-2 text-xl font-semibold leading-snug text-ink sm:text-2xl">{q.q}</p>

                <div className="mt-6 grid gap-2.5">
                  {q.options.map((o, i) => {
                    const isAns = checked && i === q.answer;
                    const isWrong = checked && i === pick && i !== q.answer;
                    return (
                      <motion.button
                        key={o}
                        onClick={() => !checked && setPick(i)}
                        whileTap={{ scale: checked ? 1 : 0.98 }}
                        animate={isWrong ? { x: [0, -8, 8, -5, 5, 0] } : {}}
                        className={cn(
                          "flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left font-semibold transition-colors",
                          isAns ? "border-good bg-[#dff3e8] text-good" : isWrong ? "border-signal bg-[#fbe9e1] text-signal" : pick === i ? "border-teal bg-teal-tint text-teal" : "border-line bg-white text-ink hover:border-teal/40",
                        )}
                      >
                        <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 text-xs font-bold", isAns ? "border-good bg-good text-white" : isWrong ? "border-signal bg-signal text-white" : pick === i ? "border-teal bg-teal text-white" : "border-line")}>
                          {isAns ? <Check className="h-4 w-4" strokeWidth={3} /> : isWrong ? <X className="h-4 w-4" strokeWidth={3} /> : "ABCD"[i]}
                        </span>
                        {o}
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {checked && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ duration: 0.5, ease: EASE }} className="overflow-hidden">
                      <div className={cn("mt-5 rounded-2xl p-4", right ? "bg-[#dff3e8]" : "bg-[#fbe9e1]")}>
                        <p className={cn("font-bold", right ? "text-good" : "text-signal")}>{right ? `Correct, in ${secs} seconds` : "Not this time"}</p>
                        <p className="mt-1 leading-relaxed text-ink">{q.why}</p>
                        {!right && <p className="mt-2 text-sm font-semibold text-signal">In the app, this one goes to your Oops zone — and comes back until you get it right on 3 different days.</p>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {checked && (
                    <motion.span
                      initial={{ opacity: 0, y: 0, scale: 0.6 }}
                      animate={{ opacity: [0, 1, 1, 0], y: -60, scale: 1 }}
                      transition={{ duration: 1.6, ease: "easeOut" }}
                      className="pointer-events-none absolute right-8 top-20 rounded-full bg-marigold px-3 py-1 font-display text-lg font-extrabold text-ink shadow-lg"
                    >
                      +{right ? 2 : 1} points
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="hidden text-xs text-ink-soft sm:block">Keys: 1–4 to pick · Enter to check</p>
              {checked ? (
                qi === demoQuestions.length - 1 ? (
                  <div className="flex gap-2">
                    <button onClick={() => reset(0)} className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-3 text-sm font-bold text-ink">
                      <RotateCcw className="h-4 w-4" /> Again
                    </button>
                    <a href={site.signUp} className="inline-flex items-center gap-2 rounded-xl bg-marigold px-5 py-3 text-sm font-bold text-ink">
                      Practise free, every day <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                ) : (
                  <button onClick={() => reset(qi + 1)} className="inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-bold text-white">
                    Next question <ArrowRight className="h-4 w-4" />
                  </button>
                )
              ) : (
                <button onClick={check} disabled={pick === null} className="rounded-xl bg-teal px-6 py-3 text-sm font-bold text-white transition-opacity disabled:opacity-40">
                  Check answer
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
