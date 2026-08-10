import { cn } from "@/lib/utils";
import { SplitText } from "@/components/motion/split-text";

export function IndexHero({
  title,
  count,
  countLabel,
  description,
  descriptionClassName,
  className,
}: {
  title: string;
  /** Number rendered as "(n) countLabel" */
  count?: number;
  countLabel?: string;
  /** Right-aligned description block (reference effect/collection hero row) */
  description?: string;
  descriptionClassName?: string;
  className?: string;
}) {
  return (
    <div className={cn("l-section-hero", className)}>
      <div className="l-container">
        <div className="l-row">
          <div className="l-col l-col-sm-8">
            <div>
              <SplitText
                as="h1"
                text={title}
                className="l-display-3 l-upper text-balance"
              />
            </div>
          </div>
        </div>
        <div className="l-row l-fade-motion" style={{ animationDelay: "0.15s" }}>
          <div className="l-col l-col-sm-3">
            <div>
              <p className="l-display-8 text-muted-foreground">
                {count !== undefined ? `(${count}) ` : ""}
                {countLabel}
              </p>
            </div>
          </div>
          {description ? (
            <div
              className={cn(
                "l-col l-col-sm-4 l-col-md-4 l-offset-sm-3 l-offset-md-5",
                descriptionClassName,
              )}
            >
              <div>
                <div
                  className="l-body-2 text-muted-foreground [&_strong]:text-foreground"
                  dangerouslySetInnerHTML={{ __html: description }}
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
