import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Arrow } from "@/components/ui/Arrow";
import { cn } from "@/lib/utils";

export type CapabilityItem = { title: string; body: string };

/**
 * Capabilities laid out as a ruled table of cells (shared hairlines, no
 * floating cards). An optional link fills the next free cell.
 */
export function CapabilityGrid({
  items,
  link,
  columns = 3,
}: {
  items: CapabilityItem[];
  link?: { label: string; href: string };
  columns?: 3 | 4;
}) {
  return (
    <ul
      className={cn(
        "grid grid-cols-1 border-l border-t border-[color:var(--rule)] sm:grid-cols-2",
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
      )}
      style={{ ["--rule" as string]: "color-mix(in oklab, var(--fg) 14%, transparent)" }}
    >
      {items.map((item, i) => (
        <li
          key={item.title}
          className="border-b border-r border-[color:var(--rule)]"
        >
          <Reveal delay={(i % columns) * 0.06} y={20} className="h-full p-6 md:p-8">
            <h3 className="font-display text-lg font-medium leading-snug tracking-[-0.02em] md:text-xl">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
              {item.body}
            </p>
          </Reveal>
        </li>
      ))}
      {link && (
        <li className="border-b border-r border-[color:var(--rule)]">
          <Link
            href={link.href}
            className="group flex h-full min-h-32 items-end justify-between gap-4 bg-accent p-6 text-on-accent transition-colors hover:bg-brand hover:text-white md:p-8"
          >
            <span className="text-xs uppercase tracking-[0.15em]">
              {link.label}
            </span>
            <Arrow className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </li>
      )}
    </ul>
  );
}
