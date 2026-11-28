"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Kolam } from "@/components/ui/art";
import { site } from "@/lib/site";

export function Cta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const dots = useTransform(scrollYProgress, [0.1, 0.85], [0, 20]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);

  return (
    <section ref={ref} className="relative bg-paper px-3 pb-3 sm:px-5 sm:pb-5">
      <motion.div style={{ scale }} className="grain relative overflow-hidden rounded-[2.5rem] bg-night px-6 py-20 text-center text-on-dark sm:rounded-[3.5rem] sm:py-28">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="drift-a absolute -left-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,#14a394_0%,transparent_62%)] opacity-50" />
          <div className="drift-b absolute -bottom-40 -right-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,#f4a51c_0%,transparent_60%)] opacity-35" />
          <div className="dots absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-4xl">
          <KolamLive v={dots} />
          <h2 className="display mt-8 text-[clamp(2.8rem,8vw,7rem)]">
            Your first 20 <span className="gold-text">starts now.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-on-dark-muted">Free to start. No card. Twenty minutes today is all it takes to begin.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={site.signUp} className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-marigold px-8 py-5 text-lg font-bold text-ink shadow-[0_24px_60px_-14px_rgb(244_165_28/0.8)] transition-transform hover:-translate-y-0.5">
              <span className="shine absolute inset-0" />
              <span className="relative">Start free on the web</span>
              <ArrowUpRight className="relative h-5 w-5 transition-transform group-hover:rotate-45" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function KolamLive({ v }: { v: MotionValue<number> }) {
  const [n, setN] = useState(0);
  useMotionValueEvent(v, "change", (x) => setN(Math.round(x)));
  return (
    <div className="mx-auto w-40 sm:w-48">
      <Kolam done={n} onDark className="w-full" />
    </div>
  );
}
