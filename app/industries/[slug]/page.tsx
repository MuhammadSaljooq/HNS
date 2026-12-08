import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ThemeSection } from "@/components/layout/ThemeSection";
import { CapabilityGrid } from "@/components/sections/CapabilityGrid";
import { CTA } from "@/components/sections/CTA";
import { Button } from "@/components/ui/Button";
import { Arrow, Check } from "@/components/ui/Arrow";
import { closingDefault, industries } from "@/content/industries";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) return { title: "Industry not found", robots: { index: false } };
  return pageMetadata({
    title: slug === "and-more" ? "Any Industry" : `Software for ${ind.name}`,
    description: `${ind.headline} ${ind.problem}`,
    path: `/industries/${ind.slug}`,
  });
}

/** Split "Your X. Your Y. Your Z." into two balanced headline lines. */
function closingLines(title: string): string[] {
  const parts = title.split(/(?<=\.)\s+/);
  if (parts.length < 2) return [title];
  return [parts.slice(0, -1).join(" "), parts[parts.length - 1]];
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = industries.findIndex((i) => i.slug === slug);
  if (index === -1) notFound();

  const ind = industries[index];
  const next = industries[(index + 1) % industries.length];
  const closing = ind.closing ?? closingDefault;

  return (
    <>
      <PageHero title={ind.name} meta={ind.segments.join(" · ")}>
        <p
          className="mt-10 max-w-3xl font-display font-medium leading-[1.1] tracking-[-0.02em]"
          style={{ fontSize: "clamp(1.375rem, 2.6vw, 2.25rem)" }}
        >
          {ind.headline}
        </p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
          {ind.problem}
        </p>
        {ind.highlights && (
          <ul className="mt-8 flex flex-col gap-3">
            {ind.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-sm md:text-base">
                <Check className="shrink-0 text-accent-ink" />
                {h}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-10">
          <Button href="/consultation" variant="primary">
            Schedule a consultation
          </Button>
        </div>
      </PageHero>

      {ind.statement && (
        <section className="border-y border-ink/10">
          <div className="mx-auto grid max-w-[83rem] gap-8 px-6 py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <h2
              className="font-display font-medium leading-[0.98] tracking-[-0.03em]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.75rem)" }}
            >
              {ind.statement.title}
            </h2>
            <p className="max-w-xl self-end text-base leading-relaxed text-ink-muted md:text-lg">
              {ind.statement.body}
            </p>
          </div>
        </section>
      )}

      <ThemeSection theme="light" id="capabilities">
        <div className="mx-auto max-w-[83rem] px-6 py-28 md:py-32">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <h2
              className="font-display font-medium leading-[0.95] tracking-[-0.03em]"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
            >
              Capabilities built around your business.
            </h2>
            <p className="max-w-md text-base leading-relaxed text-ink-muted lg:justify-self-end">
              Choose only the features you need. Add more as your business
              grows.
            </p>
          </div>
          <div className="mt-14">
            <CapabilityGrid
              items={ind.capabilities}
              columns={ind.capabilities.length > 6 ? 4 : 3}
              link={
                ind.capabilities.length > 6
                  ? { label: "Schedule a consultation", href: "/consultation" }
                  : undefined
              }
            />
          </div>
        </div>
      </ThemeSection>

      <nav aria-label="Next industry" className="mx-auto max-w-[83rem] px-6">
        <Link
          href={`/industries/${next.slug}`}
          className="group flex items-center justify-between gap-6 border-b border-ink/10 py-12"
        >
          <span>
            <span className="block text-xs uppercase tracking-[0.15em] text-ink-muted">
              Next industry
            </span>
            <span
              className="mt-2 block font-display font-medium tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3"
              style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)" }}
            >
              {next.name}
            </span>
          </span>
          <Arrow className="size-8 shrink-0 text-ink-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-accent-ink" />
        </Link>
      </nav>

      <CTA lines={closingLines(closing.title)} body={closing.body} />
    </>
  );
}
