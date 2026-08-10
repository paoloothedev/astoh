import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function CtaBand({
  title,
  subtitle,
  action,
  className,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden border-t border-border/50 py-24 sm:py-32", className)}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.07),transparent_60%)]" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Reveal>
          <h2 className="l-display-2 font-heading font-medium text-balance">
            {title}
          </h2>
          {subtitle ? (
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {subtitle}
            </p>
          ) : null}
          {action ? (
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {action}
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
