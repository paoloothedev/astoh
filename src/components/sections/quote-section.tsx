import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function QuoteSection({
  quote,
  attribution,
  className,
}: {
  quote: string;
  attribution?: string;
  className?: string;
}) {
  return (
    <section className={cn("py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Reveal>
          <p className="l-display-3 font-heading font-medium text-balance">
            “{quote}”
          </p>
          {attribution ? (
            <p className="l-label mt-8 text-muted-foreground">{attribution}</p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
