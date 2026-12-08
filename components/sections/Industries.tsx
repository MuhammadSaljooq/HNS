"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { ThemeSection } from "@/components/layout/ThemeSection";
import { industries } from "@/content/industries";

/** Home: industries we support, as pills linking to each industry page. */
export function Industries() {
  const ref = useRef<HTMLUListElement>(null);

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
      <div className="mx-auto max-w-5xl px-6 py-32 text-center">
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
        <ul ref={ref} className="mt-12 flex flex-wrap justify-center gap-3">
          {industries.map((ind) => (
            <li key={ind.slug} data-pill>
              <Link
                href={`/industries/${ind.slug}`}
                className="inline-block rounded-full border border-ink/20 px-5 py-2.5 text-sm transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-on-accent"
              >
                {ind.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </ThemeSection>
  );
}
