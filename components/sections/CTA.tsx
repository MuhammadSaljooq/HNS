"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { site } from "@/content/site";
import { SplitText } from "@/components/ui/SplitText";
import { Button } from "@/components/ui/Button";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { Check } from "@/components/ui/Arrow";

export type CTAProps = {
  /** Headline, one string per line. The final character renders in steel. */
  lines?: string[];
  body?: string;
  /** Optional short assurances shown above the button. */
  points?: string[];
};

const defaults = {
  lines: ["Ready to see", "what's possible?"],
  body: "Schedule a free consultation and let's explore how a custom solution can help your business run more efficiently and grow.",
};

export function CTA({ lines = defaults.lines, body = defaults.body, points }: CTAProps) {
  const ref = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const root = ref.current;
    const glow = glowRef.current;
    if (!root || !glow || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to(glow, {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const last = lines.length - 1;
  // Longer headlines step down a size so each line stays on one line.
  const longest = Math.max(...lines.map((l) => l.length));
  const fontSize =
    longest > 18 ? "clamp(2.25rem, 5.2vw, 4.75rem)" : "clamp(2.5rem, 7vw, 6rem)";

  return (
    <section
      ref={ref}
      data-theme="ink"
      className="relative z-10 flex min-h-screen shadow-[0_2px_0_0_var(--color-ink)] flex-col items-center justify-center overflow-hidden bg-ink px-6 py-32 text-center text-paper"
    >
      <div className="dot-grid pointer-events-none absolute inset-0" />
      {/* Accent radial glow */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-ink opacity-[0.12] blur-[140px]"
      />

      <div className="relative z-10 flex flex-col items-center">
        <h2
          className="max-w-6xl font-display font-medium leading-[0.95] tracking-[-0.04em]"
          style={{ fontSize }}
        >
          {lines.map((line, i) => {
            const isLast = i === last;
            const text = isLast ? line.slice(0, -1) : line;
            return (
              <span key={line} className="block">
                <SplitText by="char" stagger={0.02} delay={i * 0.2}>
                  {text}
                </SplitText>
                {isLast && <span className="text-accent-ink">{line.slice(-1)}</span>}
              </span>
            );
          })}
        </h2>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-paper/70 md:text-lg">
          {body}
        </p>

        {points && (
          <ul className="mt-10 flex flex-col items-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.15em] text-paper/80 sm:flex-row">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="text-accent-ink" />
                {p}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-12 flex flex-col items-center gap-8">
          <Button
            href="/consultation"
            variant="primary"
            className="hover:text-white"
          >
            Schedule a consultation
          </Button>
          <MagneticLink
            href={`mailto:${site.email}`}
            className="font-display text-lg tracking-tight text-paper/80 underline decoration-paper/30 decoration-1 underline-offset-8 transition-colors hover:text-paper hover:decoration-accent-ink md:text-2xl"
          >
            {site.email}
          </MagneticLink>
        </div>
      </div>
    </section>
  );
}
