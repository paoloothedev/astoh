import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function RecallSection({
  eyebrow,
  title,
  body,
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn("border-t border-border/50 py-24 sm:py-32", className)}
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="lg:col-span-7">
          {eyebrow ? (
            <p className="l-label mb-5 text-muted-foreground">{eyebrow}</p>
          ) : null}
          <h2 className="l-display-2 font-heading font-medium text-balance">
            {title}
          </h2>
          {body ? (
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {body}
            </p>
          ) : null}
        </Reveal>
        <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <Reveal delay={0.1}>
            {action ? (
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                {action}
              </div>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
