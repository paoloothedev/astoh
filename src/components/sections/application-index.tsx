import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { applications, getApplicationProducts } from "@/lib/applications";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export async function ApplicationIndex({
  className,
}: {
  className?: string;
}) {
  const t = await getTranslations("applications");

  return (
    <div className={cn("grid gap-6 sm:grid-cols-2", className)}>
      {applications.map((app, i) => {
        const count = getApplicationProducts(app).length;
        const name = t(`${app.nameKey}.name`);
        const desc = t(`${app.descriptionKey}.description`);
        return (
          <Reveal key={app.slug} delay={(i % 2) * 0.08}>
            <Link
              href={`/applications/${app.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden border border-border/60 bg-card"
              data-cursor="discover"
            >
              <Image
                src={app.image}
                alt={name}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="l-label text-white/60">
                  {count} · {t("surfaces")}
                </p>
                <h3 className="mt-3 font-heading text-3xl font-medium text-white sm:text-4xl">
                  {name}
                </h3>
                <p className="mt-3 max-w-sm text-sm text-white/70">{desc}</p>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
