"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Search } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Panel } from "@/components/ui/panel";
import { products } from "@/lib/products";

export function SearchPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("nav");
  const pt = useTranslations("products");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .map((p) => ({
        slug: p.slug,
        image: p.image,
        name: pt(`${p.nameKey}.name`),
        description: pt(`${p.descriptionKey}.description`),
      }))
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [query, pt]);

  const inputId = "search-input";

  return (
    <Panel
      open={open}
      onClose={onClose}
      title={t("search")}
      bodyClassName="p-0"
    >
      <div className="border-b border-border/60 px-6 py-5">
        <label htmlFor={inputId} className="l-label mb-3 block text-muted-foreground">
          {t("searchPlaceholder")}
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute start-0 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            id={inputId}
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchHint")}
            className="w-full border-b border-border/60 bg-transparent py-3 ps-9 text-lg text-foreground outline-none placeholder:text-muted-foreground/50 focus:border-primary"
          />
        </div>
      </div>

      <div className="divide-y divide-border/50 px-6">
        {query && results.length === 0 ? (
          <p className="py-8 text-sm text-muted-foreground">{t("searchEmpty")}</p>
        ) : null}
        {results.map((p) => (
          <Link
            key={p.slug}
            href={`/products/${p.slug}`}
            onClick={onClose}
            className="group flex items-center gap-4 py-4"
            data-cursor=""
          >
            <div className="relative aspect-square w-16 shrink-0 overflow-hidden">
              <Image
                src={p.image}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="truncate font-heading text-sm font-medium">
                {p.name}
              </h4>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                {p.description}
              </p>
            </div>
            <ArrowRight
              className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary rtl:-scale-x-100"
              aria-hidden
            />
          </Link>
        ))}
        {!query ? (
          <p className="py-8 text-sm text-muted-foreground">
            {t("searchPrompt")}
          </p>
        ) : null}
      </div>
    </Panel>
  );
}
