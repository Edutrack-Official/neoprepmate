"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

const appHost = site.app.replace(/^https?:\/\//, "");

export function Cta() {
  return (
    <section className="relative bg-paper px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="grain relative overflow-hidden rounded-[2.5rem] bg-night px-6 py-20 text-center text-on-dark sm:rounded-[3.5rem] sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="drift-a absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,#14a394_0%,transparent_62%)] opacity-45" />
          <div className="drift-b absolute -bottom-40 -right-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,#f4a51c_0%,transparent_60%)] opacity-30" />
        </div>
        <Reveal className="relative mx-auto max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-on-dark-muted">
            <Sparkles className="h-4 w-4 text-marigold" /> Your NEET journey
          </p>
          <h2 className="display mt-6 text-[clamp(2.4rem,6vw,4.8rem)] leading-[1.05]">
            Small steps every day. <span className="gold-text">Big results in May.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-on-dark-muted">One chapter, one test, one cleared mistake at a time. Start today. It&apos;s free.</p>
          <div className="mt-9 flex flex-col items-center gap-4">
            <a
              href={site.app}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-marigold px-8 py-5 text-lg font-bold text-ink shadow-[0_24px_60px_-14px_rgb(244_165_28/0.8)] transition-transform hover:-translate-y-0.5"
            >
              <span className="shine absolute inset-0" />
              <span className="relative">Open the app</span>
              <ArrowUpRight className="relative h-5 w-5 transition-transform group-hover:rotate-45" />
            </a>
            <a href={site.app} className="font-mono text-sm text-on-dark-muted underline-offset-4 hover:text-white hover:underline">
              {appHost}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
