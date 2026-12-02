"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, ShieldCheck } from "lucide-react";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/* The five palette states, as in the NEET CBT-style player. */
const STATES = [
  { k: "Not visited", cls: "bg-white text-ink border border-line" },
  { k: "Not answered", cls: "bg-signal text-white" },
  { k: "Answered", cls: "bg-good text-white" },
  { k: "Marked for review", cls: "bg-violet text-white" },
  { k: "Answered & marked", cls: "bg-violet text-white ring-2 ring-good ring-offset-1" },
];

const KINDS = [
  ["Chapter tests", "One chapter, timed"],
  ["Part tests", "Half the syllabus"],
  ["Past NEET papers", "Real papers, real timing"],
  ["Weekly full mock", "180 questions, ranked"],
  ["Open mocks", "Register free, write together"],
  ["Make your own", "Pick chapters and length"],
];

function Palette() {
  const start = () => ({ cur: 18, grid: Array.from({ length: 45 }, (_, k) => (k < 18 ? [2, 2, 1, 2, 3, 2, 4, 2, 2][k % 9] : 0)) });
  const [{ grid, cur }, set] = useState(start);
  useEffect(() => {
    const id = setInterval(() => {
      set(({ grid: g, cur: c }) => {
        if (c >= 44) return start();
        const copy = [...g];
        copy[c] = [2, 2, 2, 1, 3, 2, 4][c % 7];
        return { grid: copy, cur: c + 1 };
      });
    }, 420);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="grid grid-cols-9 gap-1.5">
      {grid.map((v, k) => (
        <motion.span key={k} layout className={cn("grid aspect-square place-items-center rounded-lg text-[0.7rem] font-bold transition-colors duration-300", STATES[v].cls, k === cur && "ring-2 ring-marigold ring-offset-2 ring-offset-night")}>
          {k + 1}
        </motion.span>
      ))}
    </div>
  );
}

export function Tests() {
  const [t, setT] = useState(3 * 3600 + 20 * 60);
  useEffect(() => {
    const id = setInterval(() => setT((x) => (x > 0 ? x - 1 : 3 * 3600)), 1000);
    return () => clearInterval(id);
  }, []);
  const hh = Math.floor(t / 3600);
  const mm = String(Math.floor((t % 3600) / 60)).padStart(2, "0");
  const ss = String(t % 60).padStart(2, "0");

  return (
    <section id="tests" className="grain relative overflow-hidden bg-night py-24 text-on-dark sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-[36rem] w-[36rem] rounded-full bg-violet/30 blur-[140px]" />
        <div className="absolute -right-20 bottom-0 h-[30rem] w-[30rem] rounded-full bg-teal-bright/20 blur-[140px]" />
      </div>
      <div className="wrap relative">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker dark>03 · Tests</Kicker>
            <h2 className="display mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.6rem)]">
              <Words text="Feels like the real NEET. Because it's built like it." hot={["real", "NEET."]} />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-on-dark-muted">The same palette, the same five question states, a server-kept clock that hands your paper in when time&apos;s up. No surprises on exam day.</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="glass rounded-[2rem] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="mono text-marigold">Weekly full mock</p>
                  <p className="display mt-1 text-2xl">Biology · Section A</p>
                </div>
                <span className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 font-mono text-lg font-medium tabular-nums">
                  <Clock className="h-4 w-4 text-marigold" /> {hh}:{mm}:{ss}
                </span>
              </div>
              <div className="mt-6">
                <Palette />
              </div>
              <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                {STATES.map((s) => (
                  <span key={s.k} className="flex items-center gap-2 text-xs text-on-dark-muted">
                    <span className={cn("h-3.5 w-3.5 rounded", s.cls)} /> {s.k}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-xl bg-violet px-4 py-2.5 text-sm font-bold">Mark for review & next</span>
                <span className="rounded-xl bg-good px-4 py-2.5 text-sm font-bold">Save & next</span>
                <span className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-on-dark-muted">Hand in</span>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={0.1}>
              <div className="rounded-[2rem] bg-marigold p-6 text-ink sm:p-7">
                <p className="mono text-ink/70">After the test</p>
                <p className="display mt-2 text-3xl leading-tight">Rank. Percentile. And what to fix first.</p>
                <ul className="mt-4 grid gap-2 text-sm font-semibold">
                  {["Your rank among everyone who wrote it, and the top 10", "Accuracy by subject, chapter and topic", "Answers you changed from right to wrong", "Questions most others got right", "Why did this go wrong? — tag each mistake"].map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" /> {x}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="glass flex gap-4 rounded-[2rem] p-6">
                <ShieldCheck className="h-8 w-8 shrink-0 text-teal-bright" />
                <p className="text-sm leading-relaxed text-on-dark-muted">
                  <span className="font-bold text-white">Checked by subject teachers.</span> Questions are checked before the paper is locked. If a key turns out wrong, we fix it and re-rank everyone.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {KINDS.map(([k, v], i) => (
            <motion.div
              key={k}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: EASE }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-marigold/50 hover:bg-white/[0.06]"
            >
              <p className="font-bold">{k}</p>
              <p className="mt-1 text-xs text-on-dark-muted">{v}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
