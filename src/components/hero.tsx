import Image from "next/image";
import { cn } from "@/lib/utils";
import { SplitText } from "@/components/motion/split-text";

function Media({
  src,
  alt,
  aspect = "3-4",
  priority = false,
}: {
  src?: string;
  alt?: string;
  aspect?: "3-4" | "16-9" | "1-2" | "1-1";
  priority?: boolean;
}) {
  if (!src) return null;
  return (
    <div
      className={cn(
        "l-media motion-safe:animate-[l-media-drift_12s_ease-in-out_infinite_alternate]",
        `l-media-${aspect}`,
      )}
    >
      <Image src={src} alt={alt ?? ""} fill priority={priority} sizes="(max-width: 1024px) 100vw, 42vw" />
    </div>
  );
}

export function Hero({
  title,
  titleSize = "l-display-2",
  titleCol,
  upper = false,
  centered = false,
  intro,
  introAlign = "right",
  image,
  imageAlt,
  imageAspect = "3-4",
  imagePriority = false,
  imageFull = false,
  heading,
  children,
  className,
}: {
  title: string;
  titleSize?: string;
  /** Title column class override (reference contact uses col-sm-8) */
  titleCol?: string;
  upper?: boolean;
  /** Center the title (reference collection hero, col-sm-10 offset-sm-1) */
  centered?: boolean;
  /** Text rendered under the title (reference "_hero" row) */
  intro?: string;
  /** Where the intro text sits: right (offset-sm-8) or left (col-sm-6) */
  introAlign?: "right" | "left";
  image?: string;
  imageAlt?: string;
  imageAspect?: "3-4" | "16-9" | "1-2" | "1-1";
  imagePriority?: boolean;
  /** Render media full-bleed below the title (reference "hero._hero-full") */
  imageFull?: boolean;
  /** Heading rendered in the offset text column (h2, display-5) */
  heading?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("l-section-hero", className)}>
      <div className="l-container">
        <div className="l-row">
          <div
            className={cn(
              centered
                ? "l-col l-col-sm-10 l-offset-sm-1"
                : titleCol ?? "l-col l-col-sm-11",
            )}
          >
            <div className={cn(centered && "text-center")}>
              <SplitText
                as="h1"
                text={title}
                className={cn(
                  titleSize,
                  "text-balance",
                  upper && "l-upper",
                )}
              />
            </div>
          </div>
        </div>
        {intro && !centered ? (
          <div className="l-row l-fade-motion" style={{ animationDelay: "0.15s" }}>
            <div
              className={
                introAlign === "right"
                  ? "l-col l-col-sm-4 l-offset-sm-8"
                  : "l-col l-col-sm-6"
              }
            >
              <div>
                <p className="l-body-2 text-muted-foreground [&_strong]:text-foreground">
                  {intro}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {imageFull ? (
        <div className="l-container" style={{ paddingTop: "max(32px,min(64px,3.3333333333vw))" }}>
          <Media src={image} alt={imageAlt} aspect={imageAspect} priority={imagePriority} />
        </div>
      ) : null}

      {!imageFull && (image || heading || children) ? (
        <div className="l-container" style={{ paddingTop: "max(32px,min(64px,3.3333333333vw))" }}>
          <div className="l-row l-ai-center">
            <div className="l-col l-col-sm-5">
              <Media src={image} alt={imageAlt} aspect={imageAspect} priority={imagePriority} />
            </div>
            <div className="l-col l-col-sm-5 l-offset-sm-1">
              <div className="l-content-mtop-8">
                {heading ? <h2 className="l-display-5">{heading}</h2> : null}
                {children}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
