import { Reveal } from "@/components/ui/Reveal";
import { serviceGroups } from "@/content/services";
import { cn } from "@/lib/utils";

/** Services page: each group as a titled block with a ruled two-column list. */
export function ServiceGroups() {
  return (
    <div className="mx-auto flex max-w-[83rem] flex-col gap-24 px-6 pb-32">
      {serviceGroups.map((group) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-title`}
          className="scroll-mt-32"
        >
          <div className="grid gap-4 border-t-2 border-ink pt-6 lg:grid-cols-[1fr_1fr] lg:items-baseline">
            <h2
              id={`${group.id}-title`}
              className="font-display font-medium leading-none tracking-[-0.03em]"
              style={{ fontSize: "clamp(1.75rem, 4vw, 3.25rem)" }}
            >
              {group.title}
            </h2>
            <p className="max-w-md text-base leading-relaxed text-ink-muted lg:justify-self-end">
              {group.summary}
            </p>
          </div>

          <ul
            className={cn(
              "mt-10 grid grid-cols-1 gap-x-12 md:grid-cols-2",
              group.services.length === 3 && "lg:grid-cols-3",
            )}
          >
            {group.services.map((s, i) => (
              <li key={s.name} className="border-t border-ink/10">
                <Reveal delay={(i % 2) * 0.06} y={20} className="py-7">
                  <h3 className="font-display text-lg font-medium tracking-[-0.02em] md:text-xl">
                    {s.name}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                    {s.blurb}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
