"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, motion, useInView, type HTMLMotionProps } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & { children: ReactNode; delay?: number; y?: number };

/** Rises into place with a soft blur, once. */
export function Reveal({ children, delay = 0, y = 36, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Heading whose words rise out of a mask one after another. `hot` words get the gold (or teal) fill. */
export function Words({ text, hot = [], tone = "gold", className, delay = 0 }: { text: string; hot?: string[]; tone?: "gold" | "teal"; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i} className="-my-[0.2em] inline-block overflow-hidden py-[0.2em] align-bottom">
          <motion.span
            className={`inline-block ${hot.includes(w.replace(/[.,!?]/g, "")) ? (tone === "gold" ? "gold-text" : "teal-text") : ""}`}
            variants={{ hidden: { y: "130%", rotate: 4 }, show: { y: 0, rotate: 0, transition: { duration: 1, ease: EASE } } }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </motion.span>
  );
}

/** Small mono label with a glowing dot. */
export function Kicker({ children, dark = false, className = "" }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={`mono inline-flex items-center gap-2.5 ${dark ? "text-on-dark-muted" : "text-ink-soft"} ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="pulse-ring absolute inset-0 rounded-full bg-marigold" />
        <span className="relative h-2 w-2 rounded-full bg-marigold" />
      </span>
      {children}
    </p>
  );
}

/** Counts up from zero when scrolled into view. */
export function Counter({ to, duration = 1.8, after = 0 }: { to: number; duration?: number; after?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const c = animate(0, to, {
      duration,
      delay: Math.max(0, after - performance.now() / 1000),
      ease: EASE,
      onUpdate: (v) => (el.textContent = Math.round(v).toLocaleString("en-IN")),
    });
    return () => c.stop();
  }, [inView, to, duration, after]);
  return <span ref={ref}>0</span>;
}
