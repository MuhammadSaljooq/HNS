import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { Point } from "@/content/home";

/**
 * A single row of short promises separated by hairlines — no cards. Used for
 * the home principles (3) and the about pillars (4).
 */
export function PointsRow({
  points,
  label,
  className,
}: {
  points: Point[];
  /** Accessible name for the list. */
  label: string;
  className?: string;
}) {
  return (
    <section
      aria-label={label}
      className={cn("border-y border-ink/10", className)}
    >
      <ul
        className={cn(
          "mx-auto grid max-w-[83rem] grid-cols-1 divide-y divide-ink/10 px-6 md:divide-x md:divide-y-0",
          points.length === 4
            ? "md:grid-cols-2 md:divide-x-0 lg:grid-cols-4 lg:divide-x"
            : "md:grid-cols-3",
        )}
      >
        {points.map((p, i) => (
          <li key={p.title} className="py-10 md:px-8 md:first:pl-0 lg:py-14">
            <Reveal delay={i * 0.08} y={24}>
              <h2 className="font-display text-xl font-medium tracking-[-0.02em] md:text-2xl">
                {p.title}
              </h2>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
                {p.body}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
