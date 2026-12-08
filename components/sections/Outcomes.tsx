"use client";

import { ThemeSection } from "@/components/layout/ThemeSection";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";
import { outcomes } from "@/content/home";

/** "Better Software. Better Business." — five outcomes as a large type list. */
export function Outcomes() {
  return (
    <ThemeSection theme="ink" id="outcomes">
      <div className="mx-auto max-w-[83rem] px-6 py-32 md:py-40">
        <h2
          className="max-w-4xl font-display font-medium leading-[0.95] tracking-[-0.03em]"
          style={{ fontSize: "clamp(2.25rem, 6vw, 5.5rem)" }}
        >
          <SplitText by="word" stagger={0.06}>
            Better Software.
          </SplitText>{" "}
          <span className="text-accent-ink">
            <SplitText by="word" stagger={0.06} delay={0.15}>
              Better Business.
            </SplitText>
          </span>
        </h2>

        <ul className="mt-20 border-b border-paper/15">
          {outcomes.map((o, i) => (
            <li key={o.title}>
              <Reveal
                delay={i * 0.05}
                y={24}
                className="group grid grid-cols-1 items-baseline gap-3 border-t border-paper/15 py-8 md:grid-cols-[1fr_minmax(0,24rem)] md:gap-10"
              >
                <h3
                  className="font-display font-medium leading-none tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3"
                  style={{ fontSize: "clamp(1.75rem, 4.2vw, 3.75rem)" }}
                >
                  {o.title}
                  <span className="text-accent-ink">.</span>
                </h3>
                <p className="text-sm leading-relaxed text-[var(--fg-muted)] md:text-base">
                  {o.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </ThemeSection>
  );
}
