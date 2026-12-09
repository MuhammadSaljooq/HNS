import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ConsultationForm } from "@/components/sections/ConsultationForm";
import { industryOptions } from "@/content/industries";
import { site } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Schedule a Consultation",
  description:
    "Have a business challenge, a software idea, or a way you'd like to operate more efficiently? Tell us about your business and schedule a free consultation.",
  path: "/consultation",
});

const steps = [
  { title: "A real conversation", body: "About your needs and goals." },
  { title: "Explore solutions", body: "Custom options for your business." },
  { title: "Move forward", body: "With a clear direction and next steps." },
];

export default function ConsultationPage() {
  return (
    <>
      <PageHero
        title="Tell us about your business."
        description="Have a business challenge, a software idea, or a way you'd like to operate more efficiently? Let's discuss it. We'll listen, learn about your goals, and explore a custom solution that fits your business."
      />

      <section className="mx-auto grid max-w-[83rem] grid-cols-1 gap-16 px-6 pb-32 lg:grid-cols-[1fr_22rem] lg:gap-24">
        <div>
          <h2 className="font-display text-2xl font-medium tracking-[-0.02em] md:text-3xl">
            Schedule a consultation
          </h2>
          <p className="mb-12 mt-3 max-w-lg text-sm leading-relaxed text-ink-muted">
            Tell us a little about your business, and we&apos;ll reach out to set
            up a consultation at a time that works for you. All fields are
            required.
          </p>
          <ConsultationForm industries={industryOptions} />
        </div>

        <aside className="flex flex-col gap-12">
          <ol className="flex flex-col">
            {steps.map((s) => (
              <li key={s.title} className="border-t border-ink/10 py-5">
                <h3 className="font-display text-lg font-medium tracking-[-0.02em]">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">{s.body}</p>
              </li>
            ))}
          </ol>

          <div className="rounded-2xl border border-line bg-deep p-7 text-paper" data-theme="ink">
            <h3 className="font-display text-lg font-medium leading-snug tracking-[-0.02em]">
              Our capabilities are a starting point — not a limit.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-paper/70">
              The tools and features you see on our site are examples of what
              we can build for your business. If you have a unique process,
              challenge, or idea, bring it to the conversation. We&apos;re here
              to create a solution{" "}
              <span className="text-accent-ink">around you</span>.
            </p>
          </div>

          <div className="flex flex-col gap-6 text-sm">
            <ContactBlock label="Email">
              <a
                href={`mailto:${site.email}`}
                className="transition-colors hover:text-accent-ink"
              >
                {site.email}
              </a>
            </ContactBlock>
            <ContactBlock label="Phone">
              <a
                href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                className="transition-colors hover:text-accent-ink"
              >
                {site.phone}
              </a>
            </ContactBlock>
          </div>
        </aside>
      </section>
    </>
  );
}

function ContactBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1 text-[11px] uppercase tracking-[0.2em] text-ink-muted">
        {label}
      </div>
      <div>{children}</div>
    </div>
  );
}
