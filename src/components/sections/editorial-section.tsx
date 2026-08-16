import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function EditorialSection({
  eyebrow,
  title,
  body,
  image,
  alt,
  flip = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <section className={cn("overflow-hidden py-24 sm:py-32", className)}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal className={cn(flip && "lg:order-2")}>
          <div className="relative aspect-[3/4] overflow-hidden bg-card" data-cursor="discover">
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className={cn(flip && "lg:order-1")}>
          {eyebrow ? (
            <p className="l-label mb-5 text-muted-foreground">{eyebrow}</p>
          ) : null}
          <h2 className="l-display-3 font-heading font-medium text-balance">
            {title}
          </h2>
          <p className="mt-6 max-w-xl whitespace-pre-line text-base leading-relaxed text-muted-foreground sm:text-lg">
            {body}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
