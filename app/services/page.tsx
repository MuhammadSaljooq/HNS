import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceGroups } from "@/components/sections/ServiceGroups";
import { CTA } from "@/components/sections/CTA";
import { assurances } from "@/content/services";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Custom software solutions — CRM, employee management, workflow automation, job management and more — plus website development, SEO and ongoing support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Solutions built around your business."
        description="Custom software and professional services designed to help you run more efficiently, serve your customers better, and grow with confidence."
      />

      <section className="mx-auto max-w-[83rem] px-6 pb-20">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2
            className="font-display font-medium leading-[0.95] tracking-[-0.03em]"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            Services that work for you.
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-ink-muted">
            Not every business needs the same tools. That&apos;s why we offer a
            range of capabilities that can be tailored to your specific goals.
            Choose what fits your business today, with the flexibility to add
            more as you grow.
          </p>
        </div>
      </section>

      <ServiceGroups />

      <CTA
        lines={["Let's build the right", "solution for your business."]}
        body="Tell us about your business, your goals, and the challenges you're facing. We'll explore options, answer your questions, and show you what's possible — no pressure, just a conversation."
        points={assurances}
      />
    </>
  );
}
