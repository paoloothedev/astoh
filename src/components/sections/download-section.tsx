import { Download } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export type DownloadEntry = {
  title: string;
  file: string;
  href: string;
  format: string;
  size: string;
};

export function DownloadSection({
  eyebrow,
  title,
  body,
  items,
  className,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  items: DownloadEntry[];
  className?: string;
}) {
  return (
    <section className={cn("py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {eyebrow ? (
            <p className="l-label mb-4 text-muted-foreground">{eyebrow}</p>
          ) : null}
          <h2 className="l-display-3 font-heading font-medium text-balance">
            {title}
          </h2>
          {body ? (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {body}
            </p>
          ) : null}
        </Reveal>

        <div className="mt-14 border-t border-border/60">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <a
                href={item.href}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-wrap items-center justify-between gap-4 border-b border-border/60 py-6"
                data-cursor="discover"
              >
                <div>
                  <h3 className="font-heading text-lg font-medium transition-colors group-hover:text-primary sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="l-label mt-2 text-muted-foreground">
                    {item.format} · {item.size}
                  </p>
                </div>
                <span className="inline-flex size-12 items-center justify-center rounded-full border border-foreground/25 text-foreground transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-background">
                  <Download className="size-5" aria-hidden />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
