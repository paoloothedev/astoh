import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { effects, getEffectProducts } from "@/lib/effects";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export async function EffectIndex({
  className,
}: {
  className?: string;
}) {
  const t = await getTranslations("effects");

  return (
    <div className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {effects.map((effect, i) => {
        const count = getEffectProducts(effect).length;
        const name = t(`${effect.nameKey}.name`);
        return (
          <Reveal key={effect.slug} delay={(i % 3) * 0.06}>
            <Link
              href={`/effects/${effect.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden border border-border/60 bg-card"
              data-cursor="discover"
            >
              <Image
                src={effect.image}
                alt={name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="l-label text-white/60">
                  {count} · {t("surfaces")}
                </p>
                <h3 className="mt-3 font-heading text-2xl font-medium text-white sm:text-3xl">
                  {name}
                </h3>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
