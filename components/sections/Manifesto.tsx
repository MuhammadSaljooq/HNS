"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { manifesto } from "@/content/about";

/** Large paragraph where words brighten as they scroll through view. */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = manifesto.split(" ");

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = el.querySelectorAll<HTMLElement>("[data-word]");
    // Without the scroll effect the words must still read at full strength.
    if (prefersReducedMotion()) {
      spans.forEach((s) => (s.style.opacity = "1"));
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spans,
        { opacity: 0.2 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.3,
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            end: "bottom 55%",
            scrub: true,
          },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="mx-auto max-w-5xl px-6 py-32 md:py-44">
      <p
        ref={ref}
        className="font-display font-medium leading-[1.02] tracking-[-0.03em]"
        style={{ fontSize: "clamp(2.25rem, 6vw, 5rem)" }}
      >
        {words.map((w, i) => (
          <span key={i} data-word style={{ opacity: 0.2 }}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
    </section>
  );
}
