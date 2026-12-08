import type { ReactNode } from "react";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";

export type PageHeroProps = {
  title: string;
  /** Optional line under the title, in steel (e.g. segments served). */
  meta?: string;
  description?: string;
  /** Extra content under the description (checklists, buttons). */
  children?: ReactNode;
};

/** Compact, half-viewport hero shared by all inner pages. */
export function PageHero({ title, meta, description, children }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[60vh] flex-col justify-center overflow-hidden px-6 pb-16 pt-40">
      <div className="dot-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto w-full max-w-7xl">
        <h1
          className="max-w-5xl font-display font-medium leading-[0.92] tracking-[-0.03em]"
          style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}
        >
          <SplitText by="char" trigger="mount" stagger={0.02}>
            {title}
          </SplitText>
        </h1>
        {meta && (
          <Reveal delay={0.15}>
            <p className="mt-6 text-sm uppercase tracking-[0.15em] text-accent-ink">
              {meta}
            </p>
          </Reveal>
        )}
        {description && (
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
              {description}
            </p>
          </Reveal>
        )}
        {children && <Reveal delay={0.3}>{children}</Reveal>}
      </div>
    </section>
  );
}
