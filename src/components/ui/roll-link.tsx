import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function RollLink({
  href,
  children,
  className,
  target,
  rel,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
}) {
  const isExternal = href.startsWith("http");
  const cls = cn(
    "group relative inline-flex items-center gap-2 overflow-hidden",
    className,
  );

  const renderLabel = (
    <>
      <span
        className="block transition-transform duration-500 ease-out group-hover:-translate-y-full"
        aria-hidden="false"
      >
        {children}
      </span>
      <span
        className="absolute inset-x-0 top-full block text-current transition-transform duration-500 ease-out group-hover:-translate-y-full"
        aria-hidden="true"
      >
        {children}
      </span>
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        className={cls}
      >
        {renderLabel}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {renderLabel}
    </Link>
  );
}
