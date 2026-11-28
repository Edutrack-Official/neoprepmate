"use client";

import { motion } from "framer-motion";
import { BellOff, HeartHandshake, Lock, MessageSquareHeart, RotateCcw, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";

const PROMISES = [
  { icon: Lock, t: "We never sell your data", b: "And we never show third-party ads." },
  { icon: BellOff, t: "Quiet hours, 10 pm – 6 am", b: "Only the reminders you choose. No offers, no sales messages." },
  { icon: RotateCcw, t: "7-day full refund", b: "Website plans are paid once and never auto-renew." },
  { icon: ShieldCheck, t: "Teachers check the content", b: "Every reported question is read by a subject teacher." },
];

export function Trust() {
  return (
    <section className="relative overflow-hidden bg-sand py-24 sm:py-32">
      <div className="wrap grid grid-cols-1 gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
        <div>
          <Kicker>For parents</Kicker>
          <h2 className="display mt-6 text-[clamp(2.4rem,5.2vw,4.4rem)] text-ink">
            <Words text="Know they're on track. Without asking twice." hot={["on", "track."]} tone="teal" />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
              When your child turns it on, you get a short Sunday summary on WhatsApp: days done, questions answered and their mock rank. Calm, honest, once a week.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {PROMISES.map((p) => (
                <div key={p.t} className="rounded-2xl border border-line bg-white p-4">
                  <p.icon className="h-5 w-5 text-teal" />
                  <p className="mt-3 font-bold text-ink">{p.t}</p>
                  <p className="text-sm text-ink-soft">{p.b}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* WhatsApp summary mock */}
        <div className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute -inset-10 rounded-full bg-teal-bright/20 blur-[90px]" />
          <motion.div initial={{ opacity: 0, y: 60, rotate: -4 }} whileInView={{ opacity: 1, y: 0, rotate: -2 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }} className="relative overflow-hidden rounded-[2rem] bg-[#e9e2d6] shadow-[0_50px_100px_-40px_rgb(28_33_38/0.5)]">
            <div className="flex items-center gap-3 bg-[#075e54] px-5 py-4 text-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon.svg" alt="" className="h-10 w-10 rounded-full" />
              <div>
                <p className="font-bold">NeoPrepMate</p>
                <p className="text-xs text-white/70">Sunday summary</p>
              </div>
              <WhatsAppIcon className="ml-auto h-5 w-5 text-white/80" />
            </div>
            <div className="grid gap-3 p-5">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.5 }} className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white p-4 text-sm text-ink shadow-sm">
                <p className="font-bold">Priya&apos;s week on NeoPrepMate 🌟</p>
                <ul className="mt-2 grid gap-1">
                  <li>✅ Today&apos;s 20 done on 6 of 7 days</li>
                  <li>📝 214 questions answered</li>
                  <li>🏆 Weekly mock rank: 38</li>
                </ul>
                <p className="mt-2 text-right text-[0.65rem] text-ink-soft">Sun 7:00 pm</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.1, duration: 0.5 }} className="ml-auto max-w-[70%] rounded-2xl rounded-tr-sm bg-[#d9fdd3] p-3 text-sm text-ink shadow-sm">
                So proud of you, kanna! 💛
                <p className="mt-1 text-right text-[0.65rem] text-ink-soft">Sun 7:04 pm ✓✓</p>
              </motion.div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.7, duration: 0.9, ease: EASE }} className="relative -mt-6 ml-6 flex max-w-xs items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
            <HeartHandshake className="h-8 w-8 shrink-0 text-marigold-deep" />
            <p className="text-sm text-ink-soft">
              <span className="font-bold text-ink">&ldquo;My parent will pay&rdquo;</span> — students can send you the plan details, price and GST in one tap.
            </p>
          </motion.div>
          <MessageSquareHeart className="sr-only" aria-hidden />
        </div>
      </div>
    </section>
  );
}
