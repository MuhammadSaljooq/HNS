import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ThemeSection } from "@/components/layout/ThemeSection";
import { CapabilityGrid } from "@/components/sections/CapabilityGrid";
import { IndustryList } from "@/components/sections/IndustryList";
import { CTA } from "@/components/sections/CTA";
import {
  choicePoints,
  featuredIndustry,
  otherIndustries,
} from "@/content/industries";

export const metadata: Metadata = pageMetadata({
  title: "Industries",
  description:
    "Custom software for insurance agencies, home services, construction, auto repair, landscaping, medical offices, cabin rentals and more.",
  path: "/industries",
});

export default function IndustriesPage() {
  const f = featuredIndustry;
  return (
    <>
      <PageHero
        title="Industries we support."
        description="Custom software solutions for real businesses across a variety of industries. Each solution is built around the way you work, your goals, and the unique needs of your business."
      />

      <ThemeSection theme="ink" id="featured">
        <div className="mx-auto max-w-[83rem] px-6 py-28 md:py-36">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <span className="inline-flex rounded-full bg-accent px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] text-on-accent">
                Featured industry
              </span>
              <h2
                className="mt-6 font-display font-medium leading-[0.95] tracking-[-0.03em]"
                style={{ fontSize: "clamp(2.25rem, 6vw, 5rem)" }}
              >
                {f.name}
              </h2>
              <p className="mt-4 text-sm uppercase tracking-[0.15em] text-accent-ink">
                {f.segments.join(" · ")}
              </p>
            </div>
            <p className="max-w-lg text-base leading-relaxed text-[var(--fg-muted)]">
              {f.problem}
            </p>
          </div>

          <div className="mt-16">
            <CapabilityGrid
              items={f.capabilities}
              columns={4}
              link={{
                label: `Explore ${f.short.toLowerCase()}`,
                href: `/industries/${f.slug}`,
              }}
            />
          </div>
        </div>
      </ThemeSection>

      <section className="mx-auto max-w-[83rem] px-6 py-32">
        <h2
          className="mb-12 font-display font-medium leading-[0.95] tracking-[-0.03em]"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
        >
          Other industries we support
        </h2>
        <IndustryList items={otherIndustries} />
        <p className="mt-10 max-w-xl text-sm leading-relaxed text-ink-muted">
          Don&apos;t see your industry?{" "}
          <Link
            href="/consultation"
            className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-accent-ink"
          >
            Tell us how your business works
          </Link>{" "}
          and we&apos;ll show you what we can build.
        </p>
      </section>

      <CTA
        lines={["Your business. Your needs.", "Your choice."]}
        body="The solutions above are examples of what we can build for your business. They are not required features. Every solution is customized to fit your specific operations, with the flexibility to start where you need it and add more as you grow."
        points={choicePoints}
      />
    </>
  );
}
