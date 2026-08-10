import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { SplitText } from "@/components/motion/split-text";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "start",
  className,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  className?: string;
  action?: React.ReactNode;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-wrap items-end justify-between gap-x-10 gap-y-6",
        align === "center" && "flex-col items-center text-center",
        className,
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        {eyebrow ? (
          <p className="l-label mb-4 text-muted-foreground">{eyebrow}</p>
        ) : null}
        <h2 className="l-display-3 font-heading font-medium text-balance">
          <SplitText text={title} />
        </h2>
        {subtitle ? (
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? (
        <div className="shrink-0">{action}</div>
      ) : null}
    </Reveal>
  );
}
