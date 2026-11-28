"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Eye, EyeOff, KeyRound, LineChart, Mail, Users } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Counter, EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { site } from "@/lib/site";

const FOCUS = [
  { ch: "Thermodynamics", n: 41, c: "#d98a06" },
  { ch: "Chemical Equilibrium", n: 33, c: "#0e5e5a" },
  { ch: "Genetics & Evolution", n: 27, c: "#2f62c8" },
  { ch: "Rotational Motion", n: 22, c: "#d98a06" },
  { ch: "Organic: GOC", n: 18, c: "#0e5e5a" },
];

const STEPS = [
  { icon: Building2, t: "We set up your centre", b: "One code for your school or a batch: the plan, the end date and how many students." },
  { icon: KeyRound, t: "Students enter the code", b: "Their plan is paid by your centre — most centres give Pro. Students pay nothing." },
  { icon: LineChart, t: "You see who needs help", b: "Test and mock scores, daily practice time and the chapters your students find hard." },
];

function Dashboard() {
  const bars = [32, 44, 38, 52, 61, 48, 70, 66, 58, 74, 80, 72, 86, 78];
  return (
    <div className="relative rounded-[2rem] border border-white/10 bg-[#0d2e2b] p-4 shadow-[0_60px_120px_-40px_rgb(0_0_0/0.8)] sm:p-6">
      <div className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 rounded-lg bg-white/5 px-3 py-1 font-mono text-[0.62rem] text-on-dark-muted">Centre view · Batch NEET 2027 · A</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
        {[
          ["Practised today", 86, "of 120"],
          ["Avg. minutes / day", 24, "this week"],
          ["Mock average", 512, "of 720"],
        ].map(([k, v, s]) => (
          <div key={k as string} className="rounded-2xl bg-white/5 p-3 sm:p-4">
            <p className="text-[0.62rem] text-on-dark-muted sm:text-xs">{k}</p>
            <p className="display mt-1 text-2xl text-white sm:text-3xl">
              <Counter to={v as number} />
            </p>
            <p className="text-[0.62rem] text-on-dark-muted">{s}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-2xl bg-white/5 p-4">
          <p className="mono text-marigold">Teaching focus</p>
          <p className="mt-1 text-xs text-on-dark-muted">Chapters ranked by how many students are weak in them</p>
          <div className="mt-3 grid gap-2.5">
            {FOCUS.map((f, i) => (
              <div key={f.ch}>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-white">{f.ch}</span>
                  <span className="text-on-dark-muted">{f.n} students</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div className="h-full rounded-full" style={{ background: f.c }} initial={{ width: 0 }} whileInView={{ width: `${(f.n / 45) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.3, delay: 0.2 + i * 0.1, ease: EASE }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-white/5 p-4">
          <p className="mono text-marigold">Practice, 14 days</p>
          <div className="mt-4 flex h-28 items-end gap-1">
            {bars.map((b, i) => (
              <motion.span key={i} className="flex-1 rounded-t bg-gradient-to-t from-teal to-teal-bright" initial={{ height: 0 }} whileInView={{ height: `${b}%` }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.04, ease: EASE }} />
            ))}
          </div>
          <p className="mt-3 text-xs text-on-dark-muted">Students who finished Today&apos;s 20</p>
        </div>
      </div>
    </div>
  );
}

export function Schools() {
  const wa = `https://wa.me/${site.company.whatsapp}?text=${encodeURIComponent("Hello NeoTechMate, we'd like a demo of NeoPrepMate for our school / coaching centre.")}`;
  return (
    <section id="schools" className="grain relative overflow-hidden bg-[#06302d] py-24 text-on-dark sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="dots absolute inset-0 opacity-50" />
        <div className="absolute -right-40 -top-40 h-[44rem] w-[44rem] rounded-full bg-marigold/20 blur-[150px]" />
        <div className="absolute -bottom-40 -left-20 h-[36rem] w-[36rem] rounded-full bg-teal-bright/25 blur-[150px]" />
      </div>
      <div className="wrap relative">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <Kicker dark>For schools & coaching centres</Kicker>
            <h2 className="display mt-6 text-[clamp(2.4rem,5.6vw,4.9rem)]">
              <Words text="Give every student a NEET coach in their pocket." hot={["NEET", "coach"]} />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="text-lg text-on-dark-muted">
              Your teaching, plus daily practice, mocks and doubt help at home — and a clear view of which students and chapters need you most. No new software to install.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <Dashboard />
            <p className="mt-2 text-center text-[0.65rem] text-white/30">Illustration · numbers are examples</p>
          </Reveal>
          <div className="grid gap-3">
            {STEPS.map((s, i) => (
              <motion.div key={s.t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }} className="glass flex gap-4 rounded-[1.6rem] p-5">
                <span className="display grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-marigold text-xl text-ink">{i + 1}</span>
                <div>
                  <p className="flex items-center gap-2 font-bold text-white">
                    <s.icon className="h-4 w-4 text-marigold" /> {s.t}
                  </p>
                  <p className="mt-1 text-sm text-on-dark-muted">{s.b}</p>
                </div>
              </motion.div>
            ))}
            <Reveal delay={0.35}>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-[1.4rem] bg-white/5 p-4">
                  <p className="flex items-center gap-2 font-bold text-white">
                    <Eye className="h-4 w-4 text-teal-bright" /> You see
                  </p>
                  <p className="mt-2 text-on-dark-muted">Test & mock scores · practice time · hard chapters</p>
                </div>
                <div className="rounded-[1.4rem] bg-white/5 p-4">
                  <p className="flex items-center gap-2 font-bold text-white">
                    <EyeOff className="h-4 w-4 text-marigold" /> You don&apos;t
                  </p>
                  <p className="mt-2 text-on-dark-muted">Students&apos; doubt chats, reports or downloads</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Platform strip */}
        <Reveal delay={0.1}>
          <div className="mt-5 grid grid-cols-1 gap-5 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex gap-4">
              <Users className="mt-1 h-7 w-7 shrink-0 text-marigold" />
              <div>
                <p className="display text-2xl text-white">Need your own tests too?</p>
                <p className="mt-1 max-w-2xl text-on-dark-muted">
                  NeoTechMate&apos;s PAT360 platform lets centres run their own question bank and tests — random papers by difficulty, scheduled windows, proctored exams, results and item analysis, leaderboards and messages to parents.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2.5 rounded-2xl bg-marigold px-6 py-4 font-bold text-ink shadow-[0_20px_50px_-16px_rgb(244_165_28/0.8)] transition-transform hover:-translate-y-0.5">
                <WhatsAppIcon className="h-5 w-5" /> Book a demo
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
              <a href={`mailto:${site.company.email}?subject=${encodeURIComponent("NeoPrepMate for our school")}`} className="inline-flex items-center gap-2 rounded-2xl border border-white/15 px-6 py-4 font-semibold text-white transition-colors hover:border-white/40">
                <Mail className="h-5 w-5" /> {site.company.email}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
