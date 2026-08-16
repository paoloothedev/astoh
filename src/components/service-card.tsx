import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function ServiceCard({
  image,
  alt,
  title,
  body,
  href,
  className,
}: {
  image: string;
  alt: string;
  title: string;
  body: string;
  href?: string;
  className?: string;
}) {
  const inner = (
    <>
      <div className="relative aspect-[3/2] overflow-hidden bg-card">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
      </div>
      <div className="mt-6">
        <h5 className="flex items-center justify-between gap-3 font-heading text-xl font-medium uppercase tracking-wide text-balance">
          {title}
          <ArrowRight
            className="size-4 shrink-0 text-primary rtl:-scale-x-100 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden
          />
        </h5>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {body}
        </p>
      </div>
    </>
  );

  return href ? (
    <Link
      href={href}
      className={cn("group block outline-none", className)}
      data-cursor="discover"
    >
      {inner}
    </Link>
  ) : (
    <div className={cn("group", className)}>{inner}</div>
  );
}
