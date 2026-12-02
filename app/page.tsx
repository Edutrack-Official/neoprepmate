import { Hero } from "@/components/sections/hero";
import { Pillars } from "@/components/sections/pillars";
import { Material } from "@/components/sections/material";
import { Planning } from "@/components/sections/planning";
import { Tests } from "@/components/sections/tests";
import { Revision } from "@/components/sections/revision";
import { MadeForYou } from "@/components/sections/made-for-you";
import { Analytics } from "@/components/sections/analytics";
import { Reels } from "@/components/sections/reels";
import { Gamify } from "@/components/sections/gamify";
import { Day } from "@/components/sections/day";
import { TryQuestion } from "@/components/sections/try-question";
import { Bento } from "@/components/sections/bento";
import { Schools } from "@/components/sections/schools";
import { Trust } from "@/components/sections/trust";
import { Plans } from "@/components/sections/plans";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      {/* The six pillars, in order */}
      <Pillars />
      <Material />
      <Planning />
      <Tests />
      <Revision />
      <MadeForYou />
      <Analytics />
      <Reels />
      <Gamify />
      {/* Then the experience around them */}
      <Day />
      <TryQuestion />
      <Bento />
      <Schools />
      <Trust />
      <Plans />
      <Faq />
      <Cta />
    </>
  );
}
