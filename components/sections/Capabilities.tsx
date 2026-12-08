"use client";

import { ThemeSection } from "@/components/layout/ThemeSection";
import { CapabilityGrid } from "@/components/sections/CapabilityGrid";
import { capabilities } from "@/content/home";

/** Home: "Your Business. Your Needs. Your Choice." capability menu. */
export function Capabilities() {
  return (
    <ThemeSection theme="light" id="capabilities">
      <div className="mx-auto max-w-[83rem] px-6 py-32">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2
            className="font-display font-medium leading-[0.95] tracking-[-0.03em]"
            style={{ fontSize: "clamp(2rem, 5vw, 4.25rem)" }}
          >
            Your Business. Your Needs.{" "}
            <span className="text-accent-ink">Your Choice.</span>
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-ink-muted">
            Every business operates differently. That&apos;s why we offer a
            range of software capabilities that can be tailored to your
            specific needs. Choose what works for your business today, with the
            flexibility to add more as you grow.
          </p>
        </div>

        <div className="mt-16">
          <CapabilityGrid
            items={capabilities}
            columns={4}
            link={{ label: "See every service", href: "/services" }}
          />
        </div>
      </div>
    </ThemeSection>
  );
}
