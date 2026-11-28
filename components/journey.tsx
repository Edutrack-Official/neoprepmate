"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ClipboardCheck, Mic, NotebookPen, Trophy, Video } from "lucide-react";
import { EASE } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/**
 * The hero story: Mentor → Prepared → Achieved.
 * Three cards light up in turn along a glowing path, then the loop restarts.
 * Fixed 480×560 stage; scaled down on small screens by the parent.
 */

const STAGES = ["Mentor", "Prepared", "Achieved"] as const;

function Badge({ n, label, on }: { n: number; label: string; on: boolean }) {
  return (
    <span className={cn("absolute -top-3 left-5 z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-colors duration-500", on ? "bg-marigold text-ink shadow-[0_8px_24px_-6px_rgb(244_165_28/0.8)]" : "bg-[#163c39] text-on-dark-muted")}>
      <span className="font-mono">0{n}</span> {label}
    </span>
  );
}

function Card({ on, className, children }: { on: boolean; className: string; children: React.ReactNode }) {
  return (
    <motion.div
      animate={{ scale: on ? 1 : 0.96, opacity: on ? 1 : 0.55, filter: on ? "saturate(1)" : "saturate(0.4)" }}
      transition={{ duration: 0.7, ease: EASE }}
      className={cn("absolute rounded-[1.6rem] border bg-[#0c2b29]/95 p-4 shadow-[0_30px_70px_-25px_rgb(0_0_0/0.75)] backdrop-blur-xl transition-colors duration-700", on ? "border-marigold/60" : "border-white/10", className)}
    >
      {children}
    </motion.div>
  );
}

function Bar({ label, value, pct, on, delay }: { label: string; value: string; pct: number; on: boolean; delay: number }) {
  return (
    <div>
      <div className="flex justify-between text-[0.72rem]">
        <span className="text-on-dark-muted">{label}</span>
        <span className="font-bold text-white">{value}</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div className="h-full rounded-full bg-gradient-to-r from-teal-bright to-marigold" animate={{ width: on ? `${pct}%` : "8%" }} transition={{ duration: 1.1, delay: on ? delay : 0, ease: EASE }} />
      </div>
    </div>
  );
}

const CONFETTI = Array.from({ length: 18 }, (_, k) => {
  const a = (k / 18) * Math.PI * 2;
  return { x: Math.cos(a) * (70 + (k % 3) * 22), y: Math.sin(a) * (55 + (k % 4) * 14) - 20, c: ["#f4a51c", "#7fe3d6", "#ffffff", "#ff8a3d"][k % 4], r: (k * 47) % 180 };
});

export function Journey() {
  const [step, setStep] = useState(-1);
  useEffect(() => {
    const start = setTimeout(() => setStep(0), 2600); // after the intro
    return () => clearTimeout(start);
  }, []);
  useEffect(() => {
    if (step < 0) return;
    const t = setTimeout(() => setStep((s) => (s >= 3 ? 0 : s + 1)), step === 3 ? 1800 : 2300);
    return () => clearTimeout(t);
  }, [step]);

  const on = (i: number) => step >= i && step < 3 + (i === 2 ? 1 : 0);
  const lit = (i: number) => step >= i;

  return (
    <div className="relative h-[620px] w-[480px]">
      {/* glow */}
      <div aria-hidden className="absolute inset-0 rounded-full bg-marigold/15 blur-[90px]" />

      {/* connecting path */}
      <svg viewBox="0 0 480 620" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d="M110 250 C110 330, 150 360, 208 362" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
        <path d="M380 452 C380 500, 350 520, 312 530" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
        <motion.path d="M110 250 C110 330, 150 360, 208 362" fill="none" stroke="#f4a51c" strokeWidth="3.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: lit(1) ? 1 : 0 }} transition={{ duration: 0.8, ease: EASE }} style={{ filter: "drop-shadow(0 0 6px #f4a51c)" }} />
        <motion.path d="M380 452 C380 500, 350 520, 312 530" fill="none" stroke="#f4a51c" strokeWidth="3.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: lit(2) ? 1 : 0 }} transition={{ duration: 0.8, ease: EASE }} style={{ filter: "drop-shadow(0 0 6px #f4a51c)" }} />
      </svg>

      {/* 01 Mentor */}
      <Card on={lit(0)} className="left-0 top-4 w-[19rem]">
        <Badge n={1} label={STAGES[0]} on={lit(0)} />
        <div className="relative mt-2 h-28 overflow-hidden rounded-2xl bg-gradient-to-br from-[#127a70] to-[#063f3b]">
          <div className="dots absolute inset-0 opacity-60" />
          <div className="absolute left-4 top-1/2 flex -translate-y-1/2 items-center gap-3 pr-16">
            <span className="relative grid h-16 w-16 place-items-center rounded-full bg-marigold text-2xl font-extrabold text-ink">
              <span className="font-display">MS</span>
              <motion.span className="absolute -inset-1 rounded-full border-2 border-marigold" animate={{ scale: [1, 1.18, 1], opacity: [0.9, 0, 0.9] }} transition={{ duration: 1.6, repeat: Infinity }} />
            </span>
            <div>
              <p className="font-bold text-white">Your mentor</p>
              <p className="text-xs text-white/70">Weekly call · 30 min</p>
            </div>
          </div>
          <span className="absolute bottom-2 right-2 grid h-10 w-12 place-items-center rounded-lg border border-white/20 bg-[#0a1f1d] text-[0.6rem] font-bold text-white/80">You</span>
          <span className="absolute right-2 top-2 flex gap-1">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-white/15">
              <Mic className="h-3 w-3 text-white" />
            </span>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#e5484d]">
              <Video className="h-3 w-3 text-white" />
            </span>
          </span>
        </div>
        <div className="mt-3 grid gap-1.5">
          {[
            [ClipboardCheck, "Test made for you · 25 Qs"],
            [NotebookPen, "Notes on your weak topics"],
          ].map(([I, t], k) => {
            const Icon = I as typeof Check;
            return (
              <motion.p key={t as string} animate={{ opacity: lit(0) ? 1 : 0.4, x: lit(0) ? 0 : -6 }} transition={{ delay: lit(0) ? 0.4 + k * 0.25 : 0, duration: 0.5 }} className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-[0.78rem] font-semibold text-white">
                <Icon className="h-4 w-4 text-marigold" /> {t as string}
                <span className="ml-auto text-[0.62rem] text-on-dark-muted">sent</span>
              </motion.p>
            );
          })}
        </div>
      </Card>

      {/* 02 Prepared */}
      <Card on={lit(1)} className="right-0 top-[17.5rem] w-[17rem]">
        <Badge n={2} label={STAGES[1]} on={lit(1)} />
        <div className="mt-2 grid gap-3">
          <Bar label="Syllabus covered" value={lit(1) ? "100%" : "—"} pct={100} on={lit(1)} delay={0.1} />
          <Bar label="Full mocks taken" value={lit(1) ? "24" : "—"} pct={86} on={lit(1)} delay={0.3} />
          <Bar label="Mistakes cleared" value={lit(1) ? "312" : "—"} pct={78} on={lit(1)} delay={0.5} />
        </div>
        <motion.p animate={{ opacity: lit(1) ? 1 : 0 }} transition={{ delay: lit(1) ? 1 : 0 }} className="mt-3 flex items-center gap-1.5 text-[0.72rem] font-bold text-good">
          <span className="grid h-4 w-4 place-items-center rounded-full bg-good">
            <Check className="h-2.5 w-2.5 text-white" strokeWidth={4} />
          </span>
          <span className="text-[#7fe3d6]">On track, every week</span>
        </motion.p>
      </Card>

      {/* 03 Achieved */}
      <Card on={lit(2)} className="bottom-0 left-4 w-[20rem]">
        <Badge n={3} label={STAGES[2]} on={lit(2)} />
        <div className="mt-2 flex items-center gap-4">
          <div className="relative h-24 w-24 shrink-0">
            <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="3.4" />
              <motion.circle cx="18" cy="18" r="15" fill="none" stroke="#f4a51c" strokeWidth="3.4" strokeLinecap="round" pathLength={1} animate={{ pathLength: lit(2) ? 0.89 : 0.05 }} transition={{ duration: 1.2, ease: EASE }} />
            </svg>
            <span className="absolute inset-0 grid place-items-center text-center">
              <span>
                <span className="font-display block text-2xl font-extrabold leading-none text-white">{lit(2) ? 641 : "—"}</span>
                <span className="text-[0.6rem] text-on-dark-muted">/ 720</span>
              </span>
            </span>
          </div>
          <div>
            <p className="flex items-center gap-1.5 whitespace-nowrap font-display text-2xl font-extrabold text-white">
              <Trophy className="h-5 w-5 text-marigold" /> NEET-ready
            </p>
            <p className="mt-1 text-xs text-on-dark-muted">Final mock score, up from 412 in the first month</p>
          </div>
        </div>
        <AnimatePresence>
          {step === 2 && (
            <motion.div key="burst" className="pointer-events-none absolute left-16 top-14" initial="a" animate="b" exit={{ opacity: 0 }}>
              {CONFETTI.map((c, k) => (
                <motion.span
                  key={k}
                  className="absolute h-2 w-1.5 rounded-sm"
                  style={{ background: c.c }}
                  variants={{ a: { x: 0, y: 0, opacity: 0, rotate: 0 }, b: { x: c.x, y: [0, c.y, c.y + 60], opacity: [0, 1, 0], rotate: c.r, transition: { duration: 1.5, delay: 0.5, ease: "easeOut" } } }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* stage dots */}
      <div className="absolute -bottom-9 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {STAGES.map((s, i) => (
          <span key={s} className="flex items-center gap-2">
            <span className={cn("h-1.5 rounded-full transition-all duration-500", on(i) || (step === 3 && i === 2) ? "w-8 bg-marigold" : "w-3 bg-white/20")} />
          </span>
        ))}
      </div>
    </div>
  );
}
