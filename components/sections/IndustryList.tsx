import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Arrow } from "@/components/ui/Arrow";
import type { Industry } from "@/content/industries";
import { industryCardNotes } from "@/content/industries";

/** Ruled two-column list of industry links with a fill sweep on hover. */
export function IndustryList({ items }: { items: Industry[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-12 border-b border-ink/10 md:grid-cols-2">
      {items.map((ind, i) => (
        <li key={ind.slug} className="border-t border-ink/10">
          <Reveal delay={(i % 2) * 0.06} y={20}>
            <Link
              href={`/industries/${ind.slug}`}
              className="group relative flex items-center justify-between gap-6 overflow-hidden py-7"
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-ink/[0.04] transition-transform duration-[400ms] ease-out group-hover:scale-x-100"
              />
              <span className="relative transition-transform duration-[400ms] ease-out group-hover:translate-x-3">
                <span className="block font-display text-xl font-medium tracking-[-0.02em] md:text-2xl">
                  {ind.name}
                </span>
                <span className="mt-1 block text-sm text-ink-muted">
                  {industryCardNotes[ind.slug] ?? ind.segments.join(", ")}
                </span>
              </span>
              <Arrow className="relative shrink-0 text-ink-muted transition-all duration-[400ms] group-hover:rotate-45 group-hover:text-accent-ink" />
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
