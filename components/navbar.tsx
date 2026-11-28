"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { nav, site } from "@/lib/site";
import { scrollToId } from "@/lib/scroll";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // One check per animation frame, and state only changes when a value really changes.
  useEffect(() => {
    let raf = 0;
    let lastSolid: boolean | null = null;
    let lastActive: string | null = null;
    const check = () => {
      raf = 0;
      const y = window.scrollY;
      const s = y > 40;
      if (s !== lastSolid) {
        lastSolid = s;
        setSolid(s);
      }
      const mid = window.innerHeight * 0.4;
      let cur = "";
      for (const n of nav) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top < mid) cur = n.id;
      }
      if (cur !== lastActive) {
        lastActive = cur;
        setActive(cur);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[80]">
        <div className="enter wrap pt-3" style={{ "--d": "2.3s" } as React.CSSProperties}>
          <nav
            className={cn(
              "flex items-center justify-between gap-3 rounded-2xl border px-3 py-2 transition-[background-color,border-color,box-shadow] duration-500 sm:px-4",
              solid ? "border-white/10 bg-night/85 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)] backdrop-blur-xl" : "border-transparent",
            )}
          >
            <a href="#top" onClick={go("top")} aria-label={`${site.name} home`}>
              <Logo dark />
            </a>
            <ul className="hidden items-center gap-0.5 lg:flex">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={go(n.id)} className={cn("relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors", active === n.id ? "text-white" : "text-on-dark-muted hover:text-white")}>
                    {active === n.id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    <span className="relative">{n.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <a href={site.signIn} className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-on-dark-muted transition-colors hover:text-white sm:block">
                Log in
              </a>
              <a href={site.signUp} className="group hidden items-center gap-1.5 rounded-xl bg-marigold px-4 py-2.5 text-sm font-bold text-ink shadow-[0_10px_30px_-10px_rgb(244_165_28/0.8)] transition-transform hover:-translate-y-0.5 sm:inline-flex">
                Start free <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
              <button onClick={() => setOpen((o) => !o)} className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-white lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] bg-night px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="dots absolute inset-0 opacity-50" />
            <ul className="relative grid gap-1">
              {nav.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <a href={`#${n.id}`} onClick={go(n.id)} className="display block py-2 text-4xl text-on-dark">
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="relative mt-8 grid gap-3">
              <a href={site.signUp} className="rounded-2xl bg-marigold py-4 text-center font-bold text-ink">
                Start free
              </a>
              <a href={site.signIn} className="rounded-2xl border border-white/15 py-4 text-center font-semibold text-white">
                Log in
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
