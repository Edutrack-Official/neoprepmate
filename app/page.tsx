import { Hero } from "@/components/sections/hero";
import { Material } from "@/components/sections/material";
import { Tour } from "@/components/sections/tour";
import { MadeForYou } from "@/components/sections/made-for-you";
import { Schools } from "@/components/sections/schools";
import { Plans } from "@/components/sections/plans";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Material />
      <Tour />
      <MadeForYou />
      <Schools />
      <Plans />
      <Faq />
      <Cta />
    </>
  );
}
