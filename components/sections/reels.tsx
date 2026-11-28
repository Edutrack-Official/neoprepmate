"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Check, Filter, Keyboard, MessageCircle, Share2, Sparkles } from "lucide-react";
import { Phone, StatusBar } from "@/components/ui/phone";
import { EASE, Kicker, Reveal, Words } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type Reel = {
  subject: string;
  chapter: string;
  bg: string;
  caption: string[];
  q: string;
  options: string[];
  answer: number;
  art: "helix" | "projectile" | "orbital";
};

/* Example reels (content written for the site). */
const REELS: Reel[] = [
  {
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    bg: "radial-gradient(circle at 40% 30%, #3b6fe0 0%, #142a66 50%, #070f26 100%)",
    caption: ["DNA is a double helix.", "Two strands, held by hydrogen bonds.", "A pairs with T, G pairs with C."],
    q: "In DNA, adenine always pairs with…",
    options: ["Guanine", "Thymine", "Cytosine", "Uracil"],
    answer: 1,
    art: "helix",
  },
  {
    subject: "Physics",
    chapter: "Motion in a Plane",
    bg: "radial-gradient(circle at 40% 30%, #f4a51c 0%, #7a4206 48%, #1d0f02 100%)",
    caption: ["Throw a ball at an angle…", "It follows a parabola.", "Range is maximum at 45°."],
    q: "For maximum range, a projectile is launched at…",
    options: ["30°", "45°", "60°", "90°"],
    answer: 1,
    art: "projectile",
  },
  {
    subject: "Chemistry",
    chapter: "Structure of Atom",
    bg: "radial-gradient(circle at 40% 30%, #14a394 0%, #0a4744 48%, #041615 100%)",
    caption: ["An s orbital is a sphere.", "A p orbital has two lobes.", "There are three p orbitals per shell."],
    q: "How many p orbitals are there in a shell (n ≥ 2)?",
    options: ["1", "2", "3", "5"],
    answer: 2,
    art: "orbital",
  },
];

function Art({ kind }: { kind: Reel["art"] }) {
  if (kind === "helix")
    return (
      <svg viewBox="0 0 100 160" className="h-full" aria-hidden>
        {Array.from({ length: 12 }, (_, i) => {
          const y = 8 + i * 12.5;
          const x = 30 * Math.sin(i * 0.7);
          return (
            <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}>
              <line x1={50 - x} y1={y} x2={50 + x} y2={y} stroke="rgba(255,255,255,.35)" strokeWidth="1.4" />
              <circle cx={50 - x} cy={y} r="3.6" fill="#f4a51c" />
              <circle cx={50 + x} cy={y} r="3.6" fill="#9ec5ff" />
            </motion.g>
          );
        })}
      </svg>
    );
  if (kind === "projectile")
    return (
      <svg viewBox="0 0 160 120" className="w-full" aria-hidden>
        <line x1="8" y1="104" x2="152" y2="104" stroke="rgba(255,255,255,.4)" strokeWidth="1.5" />
        <motion.path d="M12 104 Q80 -10 148 104" fill="none" stroke="#ffd47a" strokeWidth="2.5" strokeDasharray="4 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: "easeInOut" }} />
        <motion.circle r="6" fill="#fff" initial={{ offsetDistance: "0%" }} animate={{ offsetDistance: "100%" }} transition={{ duration: 1.6, ease: "easeInOut" }} style={{ offsetPath: "path('M12 104 Q80 -10 148 104')" }} />
        <path d="M12 104 L34 82" stroke="#fff" strokeWidth="1.5" />
        <text x="30" y="98" fill="#fff" fontSize="9" fontWeight="700">45°</text>
      </svg>
    );
  return (
    <svg viewBox="0 0 160 140" className="w-full" aria-hidden>
      <circle cx="80" cy="70" r="5" fill="#fff" />
      {[0, 60, 120].map((r, i) => (
        <motion.ellipse key={r} cx="80" cy="70" rx="58" ry="17" fill="rgba(127,227,214,.18)" stroke="#7fe3d6" strokeWidth="1.5" transform={`rotate(${r} 80 70)`} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: i * 0.25, duration: 0.6 }} style={{ transformOrigin: "80px 70px" }} />
      ))}
    </svg>
  );
}

/** One reel: caption lines play, then its question slides up and gets answered. */
function ReelPlayer() {
  const [r, setR] = useState(0);
  const [t, setT] = useState(0); // 0..2 captions, 3 question, 4 answered
  useEffect(() => {
    const id = setTimeout(() => {
      if (t < 4) setT(t + 1);
      else {
        setT(0);
        setR((x) => (x + 1) % REELS.length);
      }
    }, t === 4 ? 1900 : t === 3 ? 1300 : 1100);
    return () => clearTimeout(id);
  }, [t, r]);
  const reel = REELS[r];

  return (
    <div className="relative h-full overflow-hidden bg-black">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={r} className="absolute inset-0 text-white" style={{ background: reel.bg }} initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
          <StatusBar dark />
          <div className="flex items-center justify-between px-4 pt-3">
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/70">Reels · {reel.subject}</span>
            <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-bold backdrop-blur">{r + 1} / {REELS.length}</span>
          </div>
          <div className="absolute inset-x-6 top-[15%] flex h-[34%] items-center justify-center">
            <Art kind={reel.art} />
          </div>
          <div className="absolute inset-x-4 top-[53%] text-center">
            <AnimatePresence mode="wait">
              {t < 3 && (
                <motion.p key={t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="mx-auto inline rounded bg-black/55 px-1.5 py-0.5 text-[11.5px] font-semibold leading-relaxed">
                  {reel.caption[t]}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <div className="absolute right-3 top-[30%] flex flex-col items-center gap-3">
            {[Bookmark, MessageCircle, Share2].map((I, i) => (
              <span key={i} className="grid h-8 w-8 place-items-center rounded-full bg-white/15 backdrop-blur">
                <I className="h-3.5 w-3.5" />
              </span>
            ))}
          </div>
          {/* progress */}
          <div className="absolute inset-x-4 bottom-3 h-0.5 overflow-hidden rounded-full bg-white/20">
            <motion.div key={`p${r}`} className="h-full bg-white" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 6.3, ease: "linear" }} />
          </div>
          <AnimatePresence>
            {t >= 3 && (
              <motion.div initial={{ y: "110%" }} animate={{ y: 0 }} exit={{ y: "110%" }} transition={{ duration: 0.55, ease: EASE }} className="absolute inset-x-3 bottom-6 rounded-2xl bg-white p-3 text-ink">
                <p className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-teal">One question · counts in today&apos;s 20</p>
                <p className="mt-1 text-[11px] font-bold leading-snug">{reel.q}</p>
                <div className="mt-2 grid grid-cols-2 gap-1.5 text-[10px]">
                  {reel.options.map((o, i) => (
                    <span key={o} className={cn("flex items-center gap-1 rounded-lg border px-2 py-1.5 transition-colors", t === 4 && i === reel.answer ? "border-good bg-[#dff3e8] font-bold text-good" : "border-line")}>
                      {t === 4 && i === reel.answer && <Check className="h-3 w-3" strokeWidth={3} />}
                      {o}
                    </span>
                  ))}
                </div>
                {t === 4 && (
                  <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="absolute -top-3 right-3 rounded-full bg-marigold px-2 py-0.5 text-[10px] font-extrabold text-ink shadow">
                    +2 points
                  </motion.span>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function Reels() {
  return (
    <section id="reels" className="grain relative overflow-hidden bg-night py-24 text-on-dark sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="dots absolute inset-0 opacity-50" />
        <div className="drift-a absolute -left-40 top-10 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,#3b6fe0_0%,transparent_62%)] opacity-35" />
        <div className="drift-b absolute -right-40 bottom-0 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,#f4a51c_0%,transparent_60%)] opacity-25" />
      </div>
      <div className="wrap relative grid grid-cols-1 gap-16 lg:grid-cols-[1fr_auto_0.9fr] lg:items-center lg:gap-12">
        <div>
          <Kicker dark>Study Reels</Kicker>
          <h2 className="display mt-6 text-[clamp(2.4rem,5.2vw,4.6rem)]">
            <Words text="Scroll that actually counts." hot={["actually", "counts."]} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-on-dark-muted">
              Short vertical lessons — one concept each, with subtitles. And every reel ends in one question that counts towards today&apos;s 20. Scrolling has never been this useful.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-2">
              {["All", "Saved", "Biology", "Physics", "Chemistry"].map((c, i) => (
                <span key={c} className={cn("rounded-full px-4 py-2 text-sm font-bold", i === 0 ? "bg-marigold text-ink" : "border border-white/15 bg-white/5 text-white")}>
                  {c}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mx-auto">
          <div className="relative">
            <div aria-hidden className="absolute -left-14 top-12 hidden h-[80%] w-40 rotate-[-8deg] rounded-[2.4rem] bg-[radial-gradient(circle_at_40%_30%,#14a394,#041615)] opacity-50 blur-[1px] sm:block" />
            <div aria-hidden className="absolute -right-14 top-12 hidden h-[80%] w-40 rotate-[8deg] rounded-[2.4rem] bg-[radial-gradient(circle_at_40%_30%,#f4a51c,#1d0f02)] opacity-50 blur-[1px] sm:block" />
            <Phone className="w-[17rem] sm:w-[18.5rem]">
              <ReelPlayer />
            </Phone>
          </div>
        </Reveal>

        <div className="grid gap-3">
          {[
            [Sparkles, "Ends in a question", "Every reel finishes with one question — counted in today's 20, with points."],
            [Bookmark, "Save, ask, jump", "Save a reel, ask a doubt about it, or open its chapter in one tap."],
            [Filter, "Pick your subject", "Filter by subject or chapter, or replay only the reels you saved."],
            [Keyboard, "Made for the web too", "Arrow keys, J/K and Space to move, pause and play."],
          ].map(([I, t, b], i) => {
            const Icon = I as typeof Sparkles;
            return (
              <motion.div key={t as string} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }} className="glass flex gap-4 rounded-[1.4rem] p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-marigold/15">
                  <Icon className="h-5 w-5 text-marigold" />
                </span>
                <div>
                  <p className="font-bold text-white">{t as string}</p>
                  <p className="text-sm text-on-dark-muted">{b as string}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
