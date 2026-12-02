"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, BarChart3, Building2, CalendarCheck, CirclePlay, ClipboardCheck, RefreshCcw, Sparkles } from "lucide-react";
import { Journey } from "@/components/journey";
import { site } from "@/lib/site";
import { scrollToId } from "@/lib/scroll";

const PILLARS = [
  { id: "learn", label: "Learn", icon: CirclePlay },
  { id: "planning", label: "Planning", icon: CalendarCheck },
  { id: "tests", label: "Tests", icon: ClipboardCheck },
  { id: "revision", label: "Revision", icon: RefreshCcw },
  { id: "made-for-you", label: "Made for you", icon: Sparkles },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

const T = 2.0; // entrances start as the intro opens
const d = (s: number) => ({ "--d": `${T + s}s` }) as React.CSSProperties;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const yPhone = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const [wide, setWide] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 70, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 70, damping: 16 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  return (
    <section ref={ref} id="top" className="grain relative overflow-hidden bg-night text-on-dark">
      {/* Aurora */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="drift-a absolute -left-[15%] -top-[25%] h-[55rem] w-[55rem] rounded-full bg-[radial-gradient(circle,#14a394_0%,transparent_62%)] opacity-55" />
        <div className="drift-b absolute -right-[18%] top-[10%] h-[48rem] w-[48rem] rounded-full bg-[radial-gradient(circle,#f4a51c_0%,transparent_60%)] opacity-30" />
        <div className="absolute bottom-[-30%] left-[30%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,#5b3fc4_0%,transparent_60%)] opacity-25" />
        <div className="dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="wrap relative grid grid-cols-1 min-h-svh items-center gap-14 pb-20 pt-32 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:pb-16 lg:pt-28">
        <motion.div style={wide ? { y: yText, opacity: fade } : undefined} className="relative z-10">
          <a
            href="#learn"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("learn");
            }}
            className="enter mb-6 inline-flex items-center gap-2 rounded-full border border-marigold/40 bg-marigold/10 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-marigold/20"
            style={d(0)}
          >
            <span className="rounded-full bg-marigold px-2.5 py-0.5 text-xs font-bold text-ink">New</span>
            Videos and study material for every chapter
            <ArrowUpRight className="h-4 w-4 text-marigold" />
          </a>
          <h1 className="enter max-w-[40rem] font-display text-[clamp(2.2rem,3.9vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white" style={d(0.05)}>
            Learn every chapter, practise every day, and walk into NEET ready.
          </h1>


          <ul className="enter mt-8 flex flex-wrap gap-2" style={d(0.3)}>
            {PILLARS.map((p) => (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(p.id);
                  }}
                  className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold backdrop-blur transition-colors ${
                    p.id === "learn" ? "border-marigold bg-marigold text-ink" : "border-white/12 bg-white/[0.06] text-white hover:border-marigold/60 hover:bg-white/10"
                  }`}
                >
                  <p.icon className={`h-4 w-4 ${p.id === "learn" ? "text-ink" : "text-marigold"}`} /> {p.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={d(0.6)}>
            <a href={site.signUp} className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-marigold px-7 py-4 text-lg font-bold text-ink shadow-[0_24px_60px_-14px_rgb(244_165_28/0.75)] transition-transform hover:-translate-y-0.5">
              <span className="shine absolute inset-0" />
              <span className="relative">Start free</span>
              <span className="relative grid h-8 w-8 place-items-center rounded-full bg-ink/10">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </a>
            <a
              href="#schools"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("schools");
              }}
              className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/5 px-6 py-4 font-semibold text-white backdrop-blur transition-colors hover:border-white/40"
            >
              <Building2 className="h-5 w-5 text-teal-bright" /> For schools
            </a>
          </div>

          <p className="enter mt-6 text-sm text-on-dark-muted" style={d(0.75)}>Free to start · Physics, Chemistry & Biology · Class 11, 12 & repeaters</p>
        </motion.div>

        {/* Learn → Prepared → Achieved */}
        <motion.div style={wide ? { y: yPhone } : undefined} className="relative mx-auto [perspective:1400px]">
          <motion.div style={{ rotateX: rx, rotateY: ry }} className="enter relative h-[409px] w-[317px] min-[400px]:h-[459px] min-[400px]:w-[355px] sm:h-[590px] sm:w-[456px] lg:h-[620px] lg:w-[480px]" >
            <div className="absolute left-0 top-0 origin-top-left scale-[0.66] min-[400px]:scale-[0.74] sm:scale-95 lg:scale-100">
              <Journey />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* bottom fade into the next section */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-night" />
    </section>
  );
}
