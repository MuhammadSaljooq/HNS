import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { PointsRow } from "@/components/sections/PointsRow";
import { Manifesto } from "@/components/sections/Manifesto";
import { MethodIntro } from "@/components/sections/MethodIntro";
import { MethodHorizontal } from "@/components/sections/MethodHorizontal";
import { CTA } from "@/components/sections/CTA";
import { aboutPillars } from "@/content/about";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Software experts focused on your business. We design and build custom software that solves real business challenges and simplifies operations.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Software experts focused on your business."
        description="We design and build custom software that solves real business challenges, simplifies operations, and helps you get more from your time, team, and investment."
      />
      <PointsRow points={aboutPillars} label="How we work with you" />
      <Manifesto />
      <MethodIntro />
      <MethodHorizontal />
      <CTA
        lines={["Let's build the right", "solution for your business."]}
        body="Tell us about your business, your challenges, and what you want to accomplish. We'll explore options and create a plan that fits your goals."
      />
    </>
  );
}
