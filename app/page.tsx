import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { PointsRow } from "@/components/sections/PointsRow";
import { principles } from "@/content/home";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Below-the-fold sections are code-split out of the initial bundle (still SSR'd).
const Outcomes = dynamic(() =>
  import("@/components/sections/Outcomes").then((m) => m.Outcomes),
);
const Capabilities = dynamic(() =>
  import("@/components/sections/Capabilities").then((m) => m.Capabilities),
);
const TextTicker = dynamic(() =>
  import("@/components/sections/TextTicker").then((m) => m.TextTicker),
);
const Industries = dynamic(() =>
  import("@/components/sections/Industries").then((m) => m.Industries),
);
const Testimonials = dynamic(() =>
  import("@/components/sections/Testimonials").then((m) => m.Testimonials),
);
const CTA = dynamic(() =>
  import("@/components/sections/CTA").then((m) => m.CTA),
);

export default function Home() {
  return (
    <>
      <Hero />
      <PointsRow points={principles} label="What we stand for" />
      <Outcomes />
      <Capabilities />
      <TextTicker />
      <Industries />
      <Testimonials />
      <CTA />
    </>
  );
}
