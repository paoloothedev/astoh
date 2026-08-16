import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";

export function NextSection({
  eyebrow,
  label,
  title,
  image,
  alt,
  href,
}: {
  eyebrow?: string;
  label: string;
  title: string;
  image: string;
  alt: string;
  href: string;
}) {
  return (
    <section className="band-light-text relative overflow-hidden">
      <Link
        href={href}
        className="group relative block min-h-[60vh] w-full"
        data-cursor="discover"
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/10" />
        <div className="relative mx-auto flex min-h-[60vh] w-full max-w-7xl flex-col justify-end px-4 pb-14 pt-32 sm:px-6 lg:px-8">
          <Reveal>
            {eyebrow ? (
              <p className="l-label mb-4 text-white/70">{eyebrow}</p>
            ) : null}
            <p className="l-label text-white/60">{label}</p>
            <h2 className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 l-display-2 font-heading font-medium text-balance text-white">
              {title}
              <ArrowRight
                className="size-10 shrink-0 text-primary transition-transform duration-500 group-hover:translate-x-2 rtl:-scale-x-100"
                aria-hidden
              />
            </h2>
          </Reveal>
        </div>
      </Link>
    </section>
  );
}
