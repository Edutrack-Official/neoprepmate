"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Phone } from "@/components/ui/phone";
import { DoubtScreen, PracticeScreen, ReelScreen, ResultScreen, ReviseScreen, TodayScreen } from "@/components/screens";
import { EASE } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    time: "6:30 am",
    tag: "Today's 20",
    title: "Twenty minutes. Every single day.",
    body: "Open the app and your day's practice is waiting. Finish 20 minutes or 20 questions and the kolam fills, the streak grows. Once you have a plan, questions come only from chapters you've finished.",
    screen: TodayScreen,
  },
  {
    time: "6:40 am",
    tag: "Practice",
    title: "Answer. See why. Instantly.",
    body: "One question at a time, with a clock. The explanation shows the moment you answer. Single, multiple-correct, numerical and integer types.",
    screen: PracticeScreen,
  },
  {
    time: "4:15 pm",
    tag: "Study Reels",
    title: "Scroll that actually counts.",
    body: "Short vertical lessons, one concept each. Every reel ends in one question, counted in today's 20. Save the ones you want to watch again.",
    screen: ReelScreen,
  },
  {
    time: "7:30 pm",
    tag: "Doubts",
    title: "Stuck? Snap it. Solved.",
    body: "Type the question or add a photo and get a worked answer in seconds. Didn't help? One tap sends it to a teacher, who usually replies within a day.",
    screen: DoubtScreen,
  },
  {
    time: "9:00 pm",
    tag: "Revise",
    title: "Your mistakes come back. Until they don't.",
    body: "Wrong answers go to the Oops zone and clear after you get them right on 3 different days. Slow or unsure ones go to the Blur zone. Flashcards return just before you'd forget.",
    screen: ReviseScreen,
  },
  {
    time: "Sunday",
    tag: "Mock test",
    title: "A full NEET. A real rank.",
    body: "180 questions in the real exam pattern. See your rank among everyone who wrote it, accuracy by subject and chapter, and insights like answers you changed from right to wrong.",
    screen: ResultScreen,
  },
];

export function Day() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setI(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length)))));
  const S = STEPS[i].screen;

  return (
    <section ref={ref} id="day" className="relative bg-night text-on-dark" style={{ height: `${STEPS.length * 85 + 40}vh` }}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="dots absolute inset-0 opacity-60" />
          <motion.div
            className="absolute right-[5%] top-1/2 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full blur-[130px]"
            animate={{ background: ["#14a394", "#f4a51c", "#7fe3d6", "#5b3fc4", "#c2410c", "#f4a51c"][i] }}
            style={{ opacity: 0.28 }}
            transition={{ duration: 1.2 }}
          />
        </div>

        <div className="wrap relative grid grid-cols-1 w-full items-center gap-6 lg:grid-cols-[1fr_auto_0.15fr] lg:gap-16">
          <div className="pt-16 lg:pt-0">
            <p className="mono text-marigold">A day with NeoPrepMate</p>
            {/* timeline */}
            <div className="mt-5 flex gap-1.5 lg:mt-8">
              {STEPS.map((s, k) => (
                <div key={s.tag} className="flex-1">
                  <div className="h-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div className="h-full rounded-full bg-marigold" initial={false} animate={{ width: k <= i ? "100%" : "0%" }} transition={{ duration: 0.6, ease: EASE }} />
                  </div>
                  <p className={cn("mt-2 hidden font-mono text-[0.62rem] uppercase tracking-[0.12em] transition-colors sm:block", k === i ? "text-white" : "text-white/35")}>{s.time}</p>
                </div>
              ))}
            </div>

            <div className="relative mt-6 min-h-[14rem] sm:min-h-[16rem] lg:mt-12">
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.55, ease: EASE }}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-marigold">
                    <span className="font-mono text-white/60">{STEPS[i].time}</span> {STEPS[i].tag}
                  </span>
                  <h3 className="display mt-4 text-[clamp(2rem,4.4vw,3.8rem)]">{STEPS[i].title}</h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-on-dark-muted sm:text-lg">{STEPS[i].body}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative mx-auto origin-top scale-[0.72] [perspective:1600px] sm:scale-[0.85] lg:origin-center lg:scale-100">
            <Phone className="w-[17rem] sm:w-[19rem]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={i}
                  className="absolute inset-0"
                  initial={{ opacity: 0, y: 60, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -40, scale: 0.98 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <S />
                </motion.div>
              </AnimatePresence>
            </Phone>
          </div>

          <div className="hidden lg:block">
            <p className="display text-[7rem] leading-none text-white/[0.06]">0{i + 1}</p>
          </div>
        </div>
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[0.65rem] text-white/30">Illustrative screens · numbers are examples</p>
      </div>
    </section>
  );
}
