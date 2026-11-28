"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, Crown, Medal, Trophy } from "lucide-react";
import { Flame } from "@/components/ui/art";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { points } from "@/lib/site";
import { cn } from "@/lib/utils";

/* Badge tiers, with the app's tier colours. */
const TIERS = [
  { t: "Bronze", fg: "#9a5b13", bg: "#fbe9d5" },
  { t: "Silver", fg: "#546173", bg: "#e8ecf1" },
  { t: "Gold", fg: "#a66f00", bg: "#fdf0c4" },
  { t: "Platinum", fg: "#0e6f80", bg: "#d6f3f7" },
  { t: "Diamond", fg: "#5b3fc4", bg: "#ebe5ff" },
];

/** League table where "You" climbs a place every few seconds (illustrative). */
function League() {
  const base = [
    { n: "Arun K.", d: 7, q: 312 },
    { n: "A student", d: 7, q: 288 },
    { n: "Divya R.", d: 6, q: 301 },
    { n: "You", d: 6, q: 276 },
    { n: "A student", d: 5, q: 240 },
  ];
  const [climb, setClimb] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setClimb((c) => (c + 1) % 4), 2200);
    return () => clearInterval(id);
  }, []);
  const rows = [...base];
  const you = rows.splice(3, 1)[0];
  rows.splice(3 - climb, 0, { ...you, d: 6 + (climb > 1 ? 1 : 0), q: you.q + climb * 20 });

  return (
    <div className="grid gap-1.5">
      {rows.map((r, i) => (
        <motion.div layout key={`${r.n}-${r.q}-${i === 3 - climb ? "you" : i}`} transition={{ duration: 0.6, ease: EASE }} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm", r.n === "You" ? "bg-marigold text-ink shadow-[0_10px_30px_-10px_rgb(244_165_28/0.8)]" : "bg-white/5 text-white")}>
          <span className="display w-5 text-lg">{i + 1}</span>
          {i === 0 && <Crown className="h-4 w-4 text-marigold" />}
          <span className="font-semibold">{r.n}</span>
          <span className="ml-auto text-xs opacity-75">
            {r.d} days · {r.q} Qs
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function PointsTicker() {
  const [total, setTotal] = useState(1240);
  const [pop, setPop] = useState<{ v: string; k: number } | null>(null);
  useEffect(() => {
    const seq = [1, 2, 2, 10, 1, 2, 20];
    let i = 0;
    const id = setInterval(() => {
      const v = seq[i % seq.length];
      setTotal((t) => t + v);
      setPop({ v: `+${v}`, k: i });
      i++;
    }, 1300);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="relative">
      <p className="display text-[clamp(3.4rem,7vw,5.2rem)] leading-none text-ink tabular-nums">{total.toLocaleString("en-IN")}</p>
      <p className="mt-1 text-sm font-semibold text-ink-soft">points this month</p>
      {pop && (
        <motion.span key={pop.k} initial={{ opacity: 0, y: 0 }} animate={{ opacity: [0, 1, 0], y: -40 }} transition={{ duration: 1.2 }} className="absolute right-0 top-0 rounded-full bg-marigold px-3 py-1 font-display text-lg font-extrabold text-ink">
          {pop.v}
        </motion.span>
      )}
    </div>
  );
}

function Heat() {
  const cells = Array.from({ length: 84 }, (_, k) => ((k * 37 + 11) % 9 > 2 ? ((k * 13) % 7 > 1 ? 2 : 1) : 0));
  return (
    <div className="grid max-w-[24rem] grid-flow-col grid-rows-7 gap-1">
      {cells.map((v, k) => (
        <motion.span
          key={k}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: k * 0.008, duration: 0.3 }}
          className={cn("aspect-square rounded-[4px]", v === 2 ? "bg-marigold ring-1 ring-[#ffd47a]" : v === 1 ? "bg-[#a9ccc6]" : "bg-sand")}
        />
      ))}
    </div>
  );
}

export function Gamify() {
  return (
    <section id="gamification" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div aria-hidden className="dots-ink pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_20%_10%,black,transparent_60%)]" />
      <div className="wrap relative">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker>Gamification</Kicker>
            <h2 className="display mt-6 max-w-4xl text-[clamp(2.4rem,5.2vw,4.6rem)] text-ink">
              <Words text="Make studying a habit you don't want to break." hot={["habit"]} tone="teal" />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-ink-soft">Points, streaks, badges and a weekly League — all for effort, not marks. So everyone has a reason to show up tomorrow, not just the toppers.</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          {/* Points */}
          <Reveal className="lg:col-span-3">
            <div className="h-full rounded-[2rem] border border-line bg-white p-6 sm:p-8">
              <p className="mono text-teal">Points</p>
              <div className="mt-4">
                <PointsTicker />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2">
                {points.map((p) => (
                  <div key={p.what} className="flex items-center gap-3 rounded-2xl bg-sand px-4 py-3">
                    <span className="display text-2xl text-teal">{p.v}</span>
                    <span className="text-sm leading-tight text-ink-soft">{p.what}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm font-semibold text-ink">Marks never earn points. Showing up does.</p>
            </div>
          </Reveal>

          {/* Streak */}
          <Reveal className="lg:col-span-3" delay={0.1}>
            <div className="h-full rounded-[2rem] border border-line bg-white p-6 sm:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="mono text-teal">Daily streak</p>
                  <p className="display mt-3 flex items-center gap-2 whitespace-nowrap text-4xl text-ink sm:text-5xl">
                    <motion.span animate={{ scale: [1, 1.15, 1], rotate: [0, -4, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
                      <Flame className="h-12 w-12" />
                    </motion.span>
                    12 days
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">Best streak: 21 days</p>
                </div>
                <span className="rounded-full bg-[#ffe6c7] px-3 py-1.5 text-xs font-bold text-[#7a4a00]">Today&apos;s 20 · done</span>
              </div>
              <div className="mt-6">
                <Heat />
              </div>
              <p className="mt-3 text-xs text-ink-soft">12 weeks · ringed in gold: days the goal was met. Finish 20 minutes or 20 questions to keep it going.</p>
            </div>
          </Reveal>

          {/* Badges */}
          <Reveal className="lg:col-span-2" delay={0.05}>
            <div className="h-full rounded-[2rem] border border-line bg-white p-6 sm:p-8">
              <p className="mono text-teal">Badges</p>
              <p className="display mt-3 text-3xl text-ink">Five tiers to climb.</p>
              <div className="mt-6 grid grid-cols-5 gap-2">
                {TIERS.map((t, i) => (
                  <motion.div key={t.t} initial={{ scale: 0, rotate: -30 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.2 + i * 0.1 }} whileHover={{ y: -6, rotate: 6 }} className="flex flex-col items-center gap-1.5">
                    <span className="grid aspect-square w-full place-items-center rounded-full shadow-inner" style={{ background: t.bg, boxShadow: `inset 0 0 0 3px ${t.fg}33` }}>
                      {i < 2 ? <Medal className="h-6 w-6" style={{ color: t.fg }} /> : i < 4 ? <Award className="h-6 w-6" style={{ color: t.fg }} /> : <Trophy className="h-6 w-6" style={{ color: t.fg }} />}
                    </span>
                    <span className="text-[0.65rem] font-bold" style={{ color: t.fg }}>
                      {t.t}
                    </span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-sand p-4">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-ink">Next: Gold</span>
                  <span className="text-ink-soft">18 / 30 days</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
                  <motion.div className="h-full rounded-full bg-[#a66f00]" initial={{ width: 0 }} whileInView={{ width: "60%" }} viewport={{ once: true }} transition={{ duration: 1.3, ease: EASE }} />
                </div>
              </div>
            </div>
          </Reveal>

          {/* League */}
          <Reveal className="lg:col-span-4" delay={0.1}>
            <div className="grain relative h-full overflow-hidden rounded-[2rem] bg-night p-6 text-on-dark sm:p-8">
              <div className="dots absolute inset-0 opacity-50" />
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-marigold/25 blur-[90px]" />
              <div className="relative grid gap-6 sm:grid-cols-[0.9fr_1.1fr] sm:items-center">
                <div>
                  <p className="mono text-marigold">Weekly League</p>
                  <p className="display mt-3 text-3xl sm:text-4xl">Effort wins here.</p>
                  <p className="mt-3 text-sm text-on-dark-muted">Ranked by days your 20 was done, then questions answered — never by marks. Resets every Monday, so anyone can top it this week. Your name shows only if you want it to.</p>
                  <p className="mt-4 text-xs text-on-dark-muted">Plus top-10 leaderboards on every full mock.</p>
                </div>
                <League />
              </div>
            </div>
          </Reveal>
        </div>
        <p className="mt-3 text-center text-[0.65rem] text-ink-soft/70">Illustration · numbers and names are examples</p>
      </div>
    </section>
  );
}
