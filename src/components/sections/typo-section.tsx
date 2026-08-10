import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";
import { cn } from "@/lib/utils";

export function TypoSection({
  eyebrow,
  title,
  body,
  action,
  className,
  size = "lg",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  action?: React.ReactNode;
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <section className={cn("py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered big heading (Laminam typo section__title) */}
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            {eyebrow ? (
              <p className="l-label mb-5 text-muted-foreground">{eyebrow}</p>
            ) : null}
            <h2
              className={cn(
                "font-heading font-medium text-balance",
                size === "lg" ? "l-display-2" : "l-display-3",
              )}
            >
              <SplitText text={title} />
            </h2>
          </Reveal>
        </div>

        {/* Offset right body + CTA (Laminam col-md-4 offset-md-7) */}
        <div className="mt-12 grid lg:grid-cols-12">
          <Reveal
            delay={0.1}
            className="lg:col-span-4 lg:col-start-8 lg:ms-auto lg:max-w-xl"
          >
            {body ? (
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {body}
              </p>
            ) : null}
            {action ? <div className="mt-8">{action}</div> : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
