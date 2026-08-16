import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function ImageFull({
  image,
  alt,
  className,
  aspect = "aspect-[21/9]",
}: {
  image: string;
  alt: string;
  className?: string;
  aspect?: string;
}) {
  return (
    <section className={cn("overflow-hidden py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div
            className={cn(
              "relative w-full overflow-hidden bg-card",
              aspect,
            )}
            data-cursor="discover"
          >
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(max-width: 1024px) 100vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
