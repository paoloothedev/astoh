import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export type HighlightItem = {
  icon: React.ElementType;
  title: string;
  body?: string;
};

export function HighlightsSection({
  eyebrow,
  title,
  items,
  className,
}: {
  eyebrow?: string;
  title: string;
  items: HighlightItem[];
  className?: string;
}) {
  return (
    <section className={cn("py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <Reveal>
            {eyebrow ? (
              <p className="l-label mb-4 text-muted-foreground">{eyebrow}</p>
            ) : null}
            <h2 className="l-display-3 font-heading font-medium text-balance">
              {title}
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden border border-border/60 bg-border/40 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title: itemTitle, body }, i) => (
            <Reveal key={itemTitle} delay={(i % 4) * 0.06} className="h-full">
              <div className="flex h-full flex-col gap-4 bg-background p-8">
                <Icon className="size-6 text-primary" aria-hidden />
                <h3 className="l-display-4 font-heading font-medium">
                  {itemTitle}
                </h3>
                {body ? (
                  <p className="mt-auto text-sm leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
