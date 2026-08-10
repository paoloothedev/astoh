import { getTranslations } from "next-intl/server";
import { MapPin, Clock, Building2 } from "lucide-react";

import { locations } from "@/lib/locations";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export async function PlaceIndex({
  className,
}: {
  className?: string;
}) {
  const t = await getTranslations("locations");

  return (
    <div className={cn("grid gap-6 md:grid-cols-3", className)}>
      {locations.map((location, i) => (
        <Reveal key={location.slug} delay={i * 0.07}>
          <div className="flex h-full flex-col border border-border/60 bg-card/40 p-8">
            <div className="flex items-center gap-3">
              {location.type === "headquarter" ? (
                <Building2 className="size-5 text-primary" aria-hidden />
              ) : (
                <MapPin className="size-5 text-primary" aria-hidden />
              )}
              <p className="l-label text-muted-foreground">
                {t(location.type === "headquarter" ? "headquarter" : "branch")}
              </p>
            </div>
            <h3 className="mt-5 font-heading text-2xl font-medium sm:text-3xl">
              {t(location.cityKey)}
            </h3>
            <p className="l-label mt-2 text-muted-foreground">
              {t(location.roleKey)}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {t(location.addressKey)}
            </p>
            <div className="mt-auto flex items-center gap-3 border-t border-border/40 pt-6">
              <Clock className="size-4 shrink-0 text-primary" aria-hidden />
              <p className="l-label text-muted-foreground">
                {t(location.hoursKey)}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
