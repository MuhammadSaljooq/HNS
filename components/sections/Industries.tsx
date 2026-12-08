"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { ThemeSection } from "@/components/layout/ThemeSection";
import { industries } from "@/content/industries";

/** Display order on the home page: Insurance Agencies sits 4th. */
const ORDER = [
  "home-services",
  "construction",
  "auto-repair",
  "insurance-agencies",
  "landscaping",
  "medical-offices",
  "cabin-rentals",
  "and-more",
];
const ordered = ORDER.map((slug) => industries.find((i) => i.slug === slug)!);
/** Two even rows of four on desktop. */
const rows = [ordered.slice(0, 4), ordered.slice(4)];

/** Home: industries we support, as pills linking to each industry page. */
export function Industries() {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll("[data-pill]"), {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.04,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 85%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <ThemeSection theme="dark" id="industries">
      <div className="mx-auto max-w-6xl px-6 py-32 text-center">
        <h2
          className="font-display font-medium leading-[0.95] tracking-[-0.03em]"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
        >
          Industries we support
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted">
          Custom software solutions for real businesses across a variety of
          industries. Each solution is built around the way you work, your
          goals, and the unique needs of your business.
        </p>
        <div ref={ref} className="mt-12 flex flex-col items-center gap-3">
          {rows.map((row, r) => (
            <ul
              key={r}
              className="flex flex-wrap justify-center gap-3 lg:flex-nowrap"
            >
              {row.map((ind) => (
                <li key={ind.slug} data-pill>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="inline-block whitespace-nowrap rounded-full border border-ink/20 px-4 py-2.5 xl:px-5 text-sm transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-on-accent"
                  >
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </ThemeSection>
  );
}
