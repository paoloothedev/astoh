import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export type GalleryImage = {
  image: string;
  alt: string;
};

export function GallerySection({
  images,
  className,
}: {
  images: GalleryImage[];
  className?: string;
}) {
  return (
    <section className={cn("py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid auto-rows-[minmax(14rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {images.map((img, i) => (
            <Reveal
              key={img.image + i}
              delay={(i % 3) * 0.06}
              className={cn(
                i % 5 === 0 && "sm:col-span-2 sm:row-span-2",
                i % 7 === 0 && "lg:col-span-2",
              )}
            >
              <div
                className="relative h-full min-h-[14rem] w-full overflow-hidden bg-card"
                data-cursor="gallery"
              >
                <Image
                  src={img.image}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
