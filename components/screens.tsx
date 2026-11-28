"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Bookmark, Camera, Check, ChevronLeft, Clock, MessageCircle, Play, Sparkles, Trophy, Volume2 } from "lucide-react";
import { Flame, Kolam } from "@/components/ui/art";
import { StatusBar } from "@/components/ui/phone";
import { cn } from "@/lib/utils";

/* Illustrative screens in the app's own look (paper, teal hero, marigold CTA). Numbers are examples. */

function TopBar() {
  return (
    <div className="flex items-center justify-between px-4 pt-3">
      <div className="flex items-center gap-1.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icon.svg" alt="" className="h-6 w-6 rounded-[7px]" />
        <span className="display text-[15px] text-teal">
          Neo<span className="text-marigold">Prep</span>Mate
        </span>
      </div>
      <span className="flex items-center gap-1 rounded-full bg-[#ffe6c7] px-2 py-0.5 text-[10px] font-bold text-[#7a4a00]">
        <Flame className="h-3 w-3" /> 12
      </span>
    </div>
  );
}

function TabBar({ active = 0 }: { active?: number }) {
  const tabs = ["Today", "Learn", "Tests", "Revise", "You"];
  return (
    <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-line bg-white/95 px-2 pb-4 pt-2 backdrop-blur">
      {tabs.map((t, i) => (
        <span key={t} className={cn("flex flex-col items-center gap-0.5 text-[8.5px] font-semibold", i === active ? "text-teal" : "text-ink-soft/60")}>
          <span className={cn("h-1.5 w-1.5 rounded-full", i === active ? "bg-marigold" : "bg-transparent")} />
          {t}
        </span>
      ))}
    </div>
  );
}

/** Today: the daily 20 with the kolam filling up. */
export function TodayScreen({ live = true }: { live?: boolean }) {
  const [done, setDone] = useState(live ? 6 : 13);
  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setDone((d) => (d >= 20 ? 6 : d + 1)), 650);
    return () => clearInterval(id);
  }, [live]);
  const mins = Math.max(0, 20 - done);

  return (
    <div className="relative h-full bg-paper">
      <StatusBar />
      <TopBar />
      <div className="px-4 pt-3">
        <p className="text-[10px] text-ink-soft">Good evening, Priya</p>
        <p className="display text-[17px] leading-tight text-ink">About 5 months to NEET. One chapter today.</p>
      </div>
      <div className="relative mx-3 mt-3 overflow-hidden rounded-[18px] bg-gradient-to-br from-[#127a70] to-[#063f3b] p-3.5 text-white">
        <div className="dots absolute inset-0 opacity-70" />
        <div className="relative flex items-center justify-between">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/70">Today&apos;s 20</p>
            <p className="display mt-1 text-[22px] leading-none">
              {done}
              <span className="text-[13px] text-white/60"> / 20 min</span>
            </p>
          </div>
          <Kolam done={done} onDark className="h-[58px] w-[72px]" />
        </div>
        <div className="relative mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-marigold py-2 text-[11px] font-bold text-ink">
          <Play className="h-3 w-3 fill-ink" /> {done >= 20 ? "Today's 20 is done" : `Continue: ${mins} minutes left`}
        </div>
      </div>
      <div className="mx-3 mt-2.5 rounded-2xl border border-line bg-white p-3">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink-soft">This week · Week 3</p>
          <p className="text-[9px] font-bold text-teal">2 of 4 done</p>
        </div>
        {[
          ["Cell: The Unit of Life", true, "#2f62c8"],
          ["Biomolecules", true, "#2f62c8"],
          ["Laws of Motion", false, "#d98a06"],
          ["Chemical Bonding", false, "#0e5e5a"],
        ].map(([t, ok, c]) => (
          <div key={t as string} className="mt-1.5 flex items-center gap-2 text-[10px]">
            <span className={cn("grid h-3.5 w-3.5 place-items-center rounded-full border", ok ? "border-teal bg-teal" : "border-line")}>{ok && <Check className="h-2.5 w-2.5 text-white" strokeWidth={4} />}</span>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: c as string }} />
            <span className={cn(ok ? "text-ink-soft line-through" : "font-semibold text-ink")}>{t}</span>
          </div>
        ))}
      </div>
      <div className="mx-3 mt-2.5 flex gap-2">
        <div className="flex-1 rounded-2xl bg-[#ebe5ff] p-2.5">
          <p className="font-mono text-[7.5px] uppercase tracking-[0.16em] text-violet">Next mock</p>
          <p className="mt-0.5 text-[10px] font-bold text-ink">Sunday · 2 h 50 m</p>
        </div>
        <div className="flex-1 rounded-2xl bg-marigold-tint p-2.5">
          <p className="font-mono text-[7.5px] uppercase tracking-[0.16em] text-marigold-deep">League</p>
          <p className="mt-0.5 text-[10px] font-bold text-ink">#4 this week</p>
        </div>
      </div>
      <TabBar active={0} />
    </div>
  );
}

/** A practice question mid-answer. */
export function PracticeScreen() {
  return (
    <div className="relative h-full bg-paper">
      <StatusBar />
      <div className="flex items-center justify-between px-4 pt-3">
        <ChevronLeft className="h-4 w-4 text-ink-soft" />
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink-soft">Question 7 · Biology</span>
        <span className="flex items-center gap-1 text-[10px] font-bold text-teal">
          <Clock className="h-3 w-3" /> 0:24
        </span>
      </div>
      <div className="mx-4 mt-2 h-1 overflow-hidden rounded-full bg-line">
        <div className="h-full w-[35%] rounded-full bg-teal" />
      </div>
      <p className="mx-4 mt-4 text-[13px] font-semibold leading-snug text-ink">Which of these cell organelles is NOT bounded by a membrane?</p>
      <div className="mx-4 mt-3 grid gap-1.5">
        {["Mitochondrion", "Ribosome", "Lysosome", "Golgi apparatus"].map((o, i) => (
          <div key={o} className={cn("flex items-center gap-2 rounded-xl border px-3 py-2 text-[11px]", i === 1 ? "border-good bg-[#dff3e8] font-bold text-good" : "border-line bg-white text-ink")}>
            <span className={cn("grid h-4 w-4 place-items-center rounded-full border text-[8px] font-bold", i === 1 ? "border-good bg-good text-white" : "border-line")}>{"ABCD"[i]}</span>
            {o}
            {i === 1 && <Check className="ml-auto h-3.5 w-3.5" strokeWidth={3} />}
          </div>
        ))}
      </div>
      <div className="mx-4 mt-3 rounded-xl bg-[#dff3e8] p-2.5 text-[10px] leading-snug text-ink">
        <p className="font-bold text-good">Correct, in 24 seconds</p>
        <p className="mt-0.5 text-ink-soft">Ribosomes are rRNA and protein, with no membrane around them.</p>
      </div>
      <div className="mx-4 mt-2 flex gap-2">
        <span className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-line bg-white py-2 text-[10px] font-semibold text-ink">
          <Bookmark className="h-3 w-3" /> Save for revision
        </span>
        <span className="grid w-9 place-items-center rounded-xl border border-line bg-white">
          <Bookmark className="h-3.5 w-3.5 text-ink-soft" />
        </span>
      </div>
      <motion.span
        className="absolute right-5 top-[46%] rounded-full bg-marigold px-2 py-0.5 text-[10px] font-extrabold text-ink shadow-lg"
        animate={{ y: [0, -18, -18], opacity: [0, 1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.6 }}
      >
        +2 points
      </motion.span>
      <div className="absolute inset-x-4 bottom-6 rounded-xl bg-teal py-2.5 text-center text-[11px] font-bold text-white">Next question</div>
    </div>
  );
}

/** A reel ending in its question. */
export function ReelScreen() {
  return (
    <div className="relative h-full overflow-hidden bg-[#06201e] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_30%,#14a394_0%,#0a4744_45%,#041615_100%)]" />
      {/* "video": a DNA-ish helix drawing */}
      <svg viewBox="0 0 100 160" className="absolute left-1/2 top-[14%] h-[46%] -translate-x-1/2 opacity-90" aria-hidden>
        {Array.from({ length: 12 }, (_, i) => {
          const y = 8 + i * 12.5;
          const x = 30 * Math.sin(i * 0.7);
          return (
            <g key={i}>
              <line x1={50 - x} y1={y} x2={50 + x} y2={y} stroke="rgba(255,255,255,.35)" strokeWidth="1.4" />
              <circle cx={50 - x} cy={y} r="3.4" fill="#f4a51c" />
              <circle cx={50 + x} cy={y} r="3.4" fill="#7fe3d6" />
            </g>
          );
        })}
      </svg>
      <StatusBar dark />
      <div className="relative flex items-center justify-between px-4 pt-3">
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/70">Reels · Biology</span>
        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-bold backdrop-blur">Cell biology</span>
      </div>
      <div className="absolute inset-x-4 top-[58%] text-center">
        <p className="mx-auto inline rounded bg-black/55 px-1.5 py-0.5 text-[11px] font-semibold leading-relaxed">
          DNA is a double helix: two strands, wound together
        </p>
      </div>
      <div className="absolute right-3 top-[34%] flex flex-col items-center gap-3 text-[8px] font-semibold">
        {[Bookmark, MessageCircle, Volume2].map((I, i) => (
          <span key={i} className="grid h-8 w-8 place-items-center rounded-full bg-white/15 backdrop-blur">
            <I className="h-3.5 w-3.5" />
          </span>
        ))}
      </div>
      <div className="absolute inset-x-3 bottom-5 rounded-2xl bg-white p-3 text-ink">
        <p className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-teal">Every reel ends in one question</p>
        <p className="mt-1 text-[11px] font-bold leading-snug">The two strands of DNA are held together by…</p>
        <div className="mt-2 grid grid-cols-2 gap-1.5 text-[10px]">
          {["Peptide bonds", "Hydrogen bonds", "Ionic bonds", "Disulfide bonds"].map((o, i) => (
            <span key={o} className={cn("rounded-lg border px-2 py-1.5", i === 1 ? "border-teal bg-teal-tint font-bold text-teal" : "border-line")}>
              {o}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Doubt: photo in, worked AI answer out, teacher behind it. */
export function DoubtScreen() {
  const steps = ["Use v² = u² + 2as.", "Here u = 0, a = 10 m/s², s = 20 m.", "v² = 2 × 10 × 20 = 400", "So v = 20 m/s."];
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((x) => (x >= steps.length + 3 ? 0 : x + 1)), 700);
    return () => clearInterval(id);
  }, [steps.length]);
  return (
    <div className="relative h-full bg-paper">
      <StatusBar />
      <div className="flex items-center gap-2 px-4 pt-3">
        <ChevronLeft className="h-4 w-4 text-ink-soft" />
        <span className="display text-[16px] text-ink">Ask a doubt</span>
        <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.16em] text-ink-soft">12 left</span>
      </div>
      <div className="ml-auto mr-4 mt-3 w-[78%] rounded-2xl rounded-br-md bg-teal p-2.5 text-white">
        <div className="flex items-center gap-1.5 rounded-lg bg-white/15 p-2 text-[9px]">
          <Camera className="h-3.5 w-3.5" /> photo · question 14.jpg
        </div>
        <p className="mt-1.5 text-[10.5px] leading-snug">A ball is dropped from 20 m. What is its speed just before it hits the ground? (g = 10 m/s²)</p>
      </div>
      <div className="ml-4 mt-2.5 w-[84%] rounded-2xl rounded-bl-md border border-line bg-white p-3">
        <p className="flex items-center gap-1 font-mono text-[7.5px] uppercase tracking-[0.18em] text-violet">
          <Sparkles className="h-3 w-3" /> AI answer · step by step
        </p>
        <ol className="mt-1.5 grid gap-1">
          {steps.map((s, i) => (
            <motion.li key={s} initial={false} animate={{ opacity: i < n ? 1 : 0, y: i < n ? 0 : 6 }} className="flex gap-1.5 text-[10.5px] leading-snug text-ink">
              <span className="font-bold text-teal">{i + 1}.</span> {s}
            </motion.li>
          ))}
        </ol>
      </div>
      <motion.div animate={{ opacity: n > steps.length ? 1 : 0 }} className="ml-4 mt-2.5 w-[84%]">
        <p className="text-[9.5px] text-ink-soft">Did it help?</p>
        <div className="mt-1 flex gap-1.5">
          <span className="rounded-full bg-good px-3 py-1 text-[9.5px] font-bold text-white">Yes</span>
          <span className="rounded-full border border-line bg-white px-3 py-1 text-[9.5px] font-bold text-ink">Ask a teacher</span>
        </div>
      </motion.div>
      <div className="absolute inset-x-3 bottom-5 flex items-center gap-2 rounded-2xl border border-line bg-white p-2">
        <span className="grid h-7 w-7 place-items-center rounded-xl bg-teal-tint">
          <Camera className="h-3.5 w-3.5 text-teal" />
        </span>
        <span className="text-[10px] text-ink-soft">Type it or add a photo…</span>
      </div>
    </div>
  );
}

/** Revise: Oops zone, Blur zone, flashcards. */
export function ReviseScreen() {
  return (
    <div className="relative h-full bg-paper">
      <StatusBar />
      <TopBar />
      <p className="display mx-4 mt-3 text-[20px] text-ink">Revise</p>
      <p className="mx-4 text-[10px] text-ink-soft">Your mistakes come back until you get them right.</p>
      <div className="mx-3 mt-3 rounded-2xl border border-[#fbe9e1] bg-white p-3">
        <div className="flex items-center justify-between">
          <p className="display text-[15px] text-signal">Oops zone</p>
          <span className="display text-[20px] text-signal">14</span>
        </div>
        <p className="text-[9.5px] leading-snug text-ink-soft">Questions you got wrong. Answer right on 3 different days to clear.</p>
        <div className="mt-2 flex gap-1">
          {[3, 2, 1].map((d, i) => (
            <span key={i} className="flex-1 rounded-md bg-[#fbe9e1] py-1 text-center text-[8.5px] font-bold text-signal">
              {d} more day{d > 1 ? "s" : ""}
            </span>
          ))}
        </div>
      </div>
      <div className="mx-3 mt-2 rounded-2xl border border-[#fff3e0] bg-white p-3">
        <div className="flex items-center justify-between">
          <p className="display text-[15px] text-[#b45309]">Blur zone</p>
          <span className="display text-[20px] text-[#b45309]">6</span>
        </div>
        <p className="text-[9.5px] leading-snug text-ink-soft">Right, but slow or unsure. Two quick right answers clear it.</p>
      </div>
      <div className="relative mx-3 mt-2 h-[22%]">
        {[2, 1, 0].map((k) => (
          <motion.div
            key={k}
            className="absolute inset-0 rounded-2xl bg-violet p-3 text-white shadow-lg"
            style={{ zIndex: 3 - k }}
            animate={{ y: k * 7, scale: 1 - k * 0.04, rotate: k === 0 ? [0, -2, 0] : 0 }}
            transition={{ rotate: { duration: 3, repeat: Infinity } }}
          >
            <p className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-white/70">Flashcards · 9 due today</p>
            <p className="mt-1.5 text-[12px] font-bold leading-snug">Site of the light reaction in photosynthesis?</p>
            <p className="mt-2 text-[9px] text-white/70">Tap to turn</p>
          </motion.div>
        ))}
      </div>
      <TabBar active={3} />
    </div>
  );
}

/** Mock result with rank and insights. */
export function ResultScreen() {
  return (
    <div className="relative h-full bg-paper">
      <StatusBar />
      <div className="flex items-center gap-2 px-4 pt-3">
        <ChevronLeft className="h-4 w-4 text-ink-soft" />
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink-soft">Weekly full mock · Result</span>
      </div>
      <div className="relative mx-3 mt-3 overflow-hidden rounded-[18px] bg-gradient-to-br from-[#127a70] to-[#063f3b] p-4 text-white">
        <div className="dots absolute inset-0 opacity-70" />
        <div className="relative flex items-center gap-3">
          <svg viewBox="0 0 36 36" className="h-[72px] w-[72px] -rotate-90">
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="3.4" />
            <motion.circle cx="18" cy="18" r="15.5" fill="none" stroke="#f4a51c" strokeWidth="3.4" strokeLinecap="round" pathLength={1} initial={{ pathLength: 0 }} animate={{ pathLength: 0.82 }} transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2 }} />
          </svg>
          <div>
            <p className="display text-[26px] leading-none">
              592<span className="text-[12px] text-white/60"> / 720</span>
            </p>
            <p className="mt-1 flex items-center gap-1 text-[10px] font-bold text-marigold">
              <Trophy className="h-3 w-3" /> Rank 38 of 1,204
            </p>
            <p className="text-[9px] text-white/70">Better than 96% who wrote it</p>
          </div>
        </div>
      </div>
      <div className="mx-3 mt-2.5 rounded-2xl border border-line bg-white p-3">
        <p className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-ink-soft">Accuracy by subject</p>
        {[
          ["Biology", 91, "#2f62c8"],
          ["Chemistry", 78, "#0e5e5a"],
          ["Physics", 64, "#d98a06"],
        ].map(([s, v, c]) => (
          <div key={s as string} className="mt-1.5">
            <div className="flex justify-between text-[9.5px] font-semibold">
              <span>{s}</span>
              <span>{v}%</span>
            </div>
            <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-sand">
              <motion.div className="h-full rounded-full" style={{ background: c as string }} initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 1.4 }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mx-3 mt-2.5 rounded-2xl bg-marigold-tint p-3">
        <p className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-marigold-deep">Worth noticing</p>
        <p className="mt-1 text-[10px] font-semibold leading-snug text-ink">4 right answers changed to wrong. Trust your first read more often.</p>
      </div>
      <div className="absolute inset-x-3 bottom-5 rounded-xl bg-teal py-2.5 text-center text-[11px] font-bold text-white">Review every answer</div>
    </div>
  );
}
