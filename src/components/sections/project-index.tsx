import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";

import { projects } from "@/lib/projects";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export async function ProjectIndex({
  className,
}: {
  className?: string;
}) {
  const t = await getTranslations("projects");

  return (
    <div className={cn("grid gap-x-8 gap-y-14 sm:grid-cols-2 md:grid-cols-3", className)}>
      {projects.map((project, i) => (
        <Reveal key={project.slug} delay={(i % 3) * 0.06}>
          <Link
            href="/projects"
            className="group block outline-none"
            data-cursor="discover"
          >
            <div className="relative aspect-[3/2] overflow-hidden border border-border/60 bg-card">
              <Image
                src={project.image}
                alt={t(`${project.titleKey}`)}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
            </div>
            <div className="mt-5">
              <ArrowUpRight
                className="size-5 text-muted-foreground transition-colors duration-300 group-hover:text-primary rtl:-scale-x-100"
                aria-hidden
              />
              <h3 className="mt-3 l-display-7 font-heading font-medium text-balance transition-colors group-hover:text-primary">
                {t(`${project.titleKey}`)}
              </h3>
              <p className="l-body-3 mt-1 text-muted-foreground">
                {t(`${project.categoryKey}`)}
              </p>
              <p className="l-label-5 mt-1 text-muted-foreground">
                {t(`${project.locationKey}`)}
              </p>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
