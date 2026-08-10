import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function TypoImageSm({
  eyebrow,
  title,
  body,
  action,
  video,
  poster,
  posterAlt,
  className,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  action?: React.ReactNode;
  video?: string;
  poster: string;
  posterAlt: string;
  className?: string;
}) {
  return (
    <section className={cn("py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Text column */}
          <Reveal className="lg:col-span-5">
            {eyebrow ? (
              <p className="l-label mb-5 text-muted-foreground">{eyebrow}</p>
            ) : null}
            <h3 className="l-display-4 font-heading font-medium text-balance">
              {title}
            </h3>
            {body ? (
              <div className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {body}
              </div>
            ) : null}
            {action ? <div className="mt-8">{action}</div> : null}
          </Reveal>

          {/* Media column — looping video with poster fallback */}
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <figure className="relative aspect-[3/4] overflow-hidden">
              <div
                className="absolute -inset-y-[8%] inset-x-0"
                style={{ animation: "l-media-drift 14s ease-in-out infinite alternate" }}
              >
                {video ? (
                  <video
                    className="h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={poster}
                    preload="metadata"
                  >
                    <source src={video} type="video/mp4" />
                  </video>
                ) : (
                  <Image
                    src={poster}
                    alt={posterAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
              </div>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
