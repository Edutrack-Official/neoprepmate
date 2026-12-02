"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { CalendarCheck, ClipboardCheck, Flame, MessageCircleQuestion, Play, RefreshCcw } from "lucide-react";
import { Phone } from "@/components/ui/phone";
import { DoubtScreen, PracticeScreen, ReelScreen, ResultScreen, ReviseScreen, TodayScreen } from "@/components/screens";
import { EASE, Kicker, Words } from "@/components/ui/reveal";
import { TOUR_EVENT } from "@/lib/scroll";
import { cn } from "@/lib/utils";

/*
 * Everything a student does inside the app, in one screen: a tab per part, the
 * matching (illustrative) phone screen beside it. Tabs move on by themselves
 * until the visitor picks one. Other links reach a tab through `TOUR_EVENT`
 * (see lib/scroll.ts: #planning, #tests, #revision, #analytics, #reels).
 */

export const TABS = [
  {
    key: "plan",
    icon: CalendarCheck,
    label: "Plan & Today's 20",
    title: "A plan that keeps you on track.",
    body: "Set your NEET date and plan chapters week by week. Unfinished ones move forward on their own. Every day, 20 minutes of practice from the chapters you've finished.",
    points: ["Weekly board", "Auto carry-forward", "Streaks & League"],
    screen: TodayScreen,
  },
  {
    key: "practice",
    icon: Play,
    label: "Practice",
    title: "Answer. See why. Instantly.",
    body: "One question at a time, with the explanation the moment you answer. Single, multiple-correct, numerical and integer types.",
    points: ["Unlimited practice", "Every answer explained", "Points for every answer"],
    screen: PracticeScreen,
  },
  {
    key: "reels",
    icon: Flame,
    label: "Reels",
    title: "Scroll that actually counts.",
    body: "Short vertical lessons, one concept each, ending in one quick question. Save the ones you want to watch again.",
    points: ["One concept a reel", "A question in each", "Save & revisit"],
    screen: ReelScreen,
  },
  {
    key: "tests",
    icon: ClipboardCheck,
    label: "Tests & analytics",
    title: "A full NEET. A real rank.",
    body: "Chapter tests to 180-question mocks in the real exam pattern. See your rank, accuracy by subject and chapter, and the chapters to work on next.",
    points: ["Weekly full mocks", "Rank & insights", "Subject-wise trends"],
    screen: ResultScreen,
  },
  {
    key: "revise",
    icon: RefreshCcw,
    label: "Revision",
    title: "Your mistakes come back. Until they don't.",
    body: "Wrong answers go to the Oops zone and clear after 3 right days. Slow ones go to the Blur zone. Mistakes are kept for all time, even on Free.",
    points: ["Oops zone", "Blur zone", "Bookmarks"],
    screen: ReviseScreen,
  },
  {
    key: "doubts",
    icon: MessageCircleQuestion,
    label: "Doubts",
    title: "Stuck? Snap it. Solved.",
    body: "Type it or add a photo and get a worked answer in seconds. Need more? One tap sends it to an expert.",
    points: ["Photo or text", "Step by step", "Expert backup"],
    screen: DoubtScreen,
  },
] as const;

const GLOW = ["#14a394", "#f4a51c", "#3b6fe0", "#5b3fc4", "#c2410c", "#7fe3d6"];

export function Tour() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);

  // Move on by itself while on screen, until the visitor picks a tab.
  useEffect(() => {
    if (!auto || !inView) return;
    const id = setTimeout(() => setI((n) => (n + 1) % TABS.length), 5200);
    return () => clearTimeout(id);
  }, [i, auto, inView]);

  // Links elsewhere on the page can open a tab.
  useEffect(() => {
    const on = (e: Event) => {
      const k = (e as CustomEvent<number>).detail;
      if (typeof k === "number") {
        setI(k);
        setAuto(false);
      }
    };
    window.addEventListener(TOUR_EVENT, on);
    return () => window.removeEventListener(TOUR_EVENT, on);
  }, []);

  const t = TABS[i];
  const S = t.screen;
  const pick = (k: number) => {
    setI(k);
    setAuto(false);
  };

  return (
    <section ref={ref} id="app" className="grain relative overflow-hidden bg-night py-16 text-on-dark sm:py-24">
      {/* in-page anchors that open a tab (handled in lib/scroll.ts) */}
      {["planning", "tests", "revision", "analytics", "reels"].map((a) => (
        <span key={a} id={a} aria-hidden className="absolute top-0" />
      ))}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="dots absolute inset-0 opacity-50" />
        <motion.div
          className="absolute right-[5%] top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 rounded-full blur-[130px]"
          animate={{ background: GLOW[i] }}
          style={{ opacity: 0.25 }}
          transition={{ duration: 1.2 }}
        />
      </div>

      <div className="wrap relative grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <Kicker dark>Inside the app</Kicker>
          <h2 className="display mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)]">
            <Words text="Everything you need, every day." hot={["every", "day."]} />
          </h2>

          {/* Tabs */}
          <div className="-mx-4 mt-7 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0" role="tablist" aria-label="Parts of the app">
            <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
              {TABS.map((x, k) => (
                <button
                  key={x.key}
                  role="tab"
                  aria-selected={k === i}
                  onClick={() => pick(k)}
                  className={cn(
                    "relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-bold transition-colors",
                    k === i ? "border-marigold bg-marigold text-ink" : "border-white/12 bg-white/[0.05] text-white hover:border-white/30",
                  )}
                >
                  <x.icon className={cn("h-4 w-4", k === i ? "text-ink" : "text-marigold")} />
                  {x.label}
                  {k === i && auto && inView && (
                    <motion.span key={`bar-${i}`} className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-ink/30" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 5.2, ease: "linear" }} />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-9 min-h-[15rem] sm:min-h-[13rem]">
            <AnimatePresence mode="wait">
              <motion.div key={t.key} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.5, ease: EASE }}>
                <h3 className="display text-[clamp(1.7rem,3vw,2.6rem)] leading-tight text-white">{t.title}</h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-on-dark-muted sm:text-lg">{t.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {t.points.map((p) => (
                    <span key={p} className="rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-1.5 text-sm font-semibold text-white/90">
                      {p}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="relative mx-auto -mb-28 origin-top scale-[0.72] sm:-mb-12 sm:scale-[0.85] lg:mb-0 lg:scale-100">
          <Phone className="w-[17rem] sm:w-[18rem]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={t.key}
                className="absolute inset-0"
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.98 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <S />
              </motion.div>
            </AnimatePresence>
          </Phone>
          <p className="mt-3 text-center text-[0.65rem] text-white/30">Illustrative screens · numbers are examples</p>
        </div>
      </div>
    </section>
  );
}

