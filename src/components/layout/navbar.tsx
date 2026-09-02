"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "motion/react";
import { Search, Menu, ChevronDown, ChevronRight, Globe } from "lucide-react";
import Image from "next/image";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { SearchPanel } from "@/components/layout/search-panel";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/lib/site";
import { effects } from "@/lib/effects";
import { applications } from "@/lib/applications";
import { useLenisLock } from "@/lib/use-lenis-lock";
import { cn } from "@/lib/utils";

type MenuNode = {
  id: string;
  label: string;
  href?: string;
  children?: MenuNode[];
  image?: { src: string; alt: string; eyelet: string };
};

function buildNav(
  t: (key: string) => string,
  et: (key: string) => string,
  at: (key: string) => string,
): MenuNode[] {
  return [
    {
      id: "products",
      label: t("products"),
      children: [
        {
          id: "products-links",
          label: t("products"),
          href: "/products",
          children: [
            { id: "pl-products", label: t("products"), href: "/products" },
            { id: "pl-collections", label: t("collections"), href: "/collections" },
            { id: "pl-sizes", label: t("sizesThickness"), href: "/sizes-and-thickness" },
            { id: "pl-cleaning", label: t("cleaning"), href: "/cleaning-and-maintenance" },
          ],
        },
        {
          id: "effects",
          label: t("effects"),
          children: effects.map((e) => ({
            id: `fx-${e.slug}`,
            label: et(`${e.nameKey}.name`),
            href: `/effects/${e.slug}`,
          })),
        },
        {
          id: "applications",
          label: t("applications"),
          children: applications.map((a) => ({
            id: `ap-${a.slug}`,
            label: at(`${a.nameKey}.name`),
            href: `/applications/${a.slug}`,
          })),
        },
        {
          id: "products-media",
          label: t("products"),
          image: {
            src: "https://www.laminam.com/wp-content/uploads/2023/10/Flooring_Laminam.jpg",
            alt: t("bigSlabs"),
            eyelet: t("productCta"),
          },
        },
      ],
    },
    {
      id: "why",
      label: t("why"),
      children: [
        { id: "wy-architects", label: t("architects"), href: "/services-for-architects-designers" },
        { id: "wy-stonemasons", label: t("stonemasons"), href: "/assistance-service-for-stonemasons" },
        { id: "wy-interior", label: t("interiorDesigners"), href: "/services-for-interior-designers-kitchen-studios" },
      ],
    },
    { id: "projects", label: t("projects"), href: "/projects" },
    { id: "where", label: t("whereToBuy"), href: "/locations-and-showrooms" },
    {
      id: "company",
      label: t("company"),
      children: [
        {
          id: "company-1",
          label: t("company"),
          children: [
            { id: "c-about", label: t("aboutUs"), href: "/about" },
            { id: "c-locations", label: t("locations"), href: "/locations-and-showrooms" },
            { id: "c-certifications", label: t("certifications"), href: "/certifications" },
          ],
        },
        {
          id: "company-2",
          label: t("company"),
          children: [
            { id: "c-contact", label: t("contact"), href: "/contact-us" },
            { id: "c-work", label: t("workWithUs"), href: "/work-with-us" },
          ],
        },
        {
          id: "company-3",
          label: t("company"),
          children: [
            { id: "c-news", label: t("news"), href: "/news" },
            { id: "c-faq", label: t("faq"), href: "/faq" },
          ],
        },
      ],
    },
    { id: "sustainability", label: t("sustainability"), href: "/sustainability" },
  ];
}

export function Navbar() {
  const t = useTranslations("nav");
  const et = useTranslations("effects");
  const at = useTranslations("applications");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchKey, setSearchKey] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileStack, setMobileStack] = useState<string[]>(["root"]);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useLenisLock(mobileOpen || searchOpen);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileStack(["root"]);
  }

  const nav = buildNav(
    (k) => t(k),
    (k) => et(k),
    (k) => at(k),
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenMenu(null);
  };

  const openMenuDelayed = (id: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setOpenMenu(id), 120);
  };

  const next = locale === "en" ? "ar" : "en";
  function onLangToggle() {
    const query = Object.fromEntries(
      new URLSearchParams(window.location.search).entries(),
    );
    router.replace({ pathname, query }, { locale: next });
  }

  const overHero = !scrolled && pathname === "/" && !searchOpen && !mobileOpen;
  const headerH = scrolled
    ? "h-[89px]"
    : "h-[89px] lg:h-[109px]";

  function findNode(id: string): MenuNode | undefined {
    const walk = (nodes: MenuNode[]): MenuNode | undefined => {
      for (const n of nodes) {
        if (n.id === id) return n;
        if (n.children) {
          const found = walk(n.children);
          if (found) return found;
        }
      }
      return undefined;
    };
    return walk(nav);
  }

  const activeNode = openMenu ? findNode(openMenu) : undefined;
  const activeNodeIsFlat = Boolean(
    activeNode?.children?.every((c) => !c.image && !c.children),
  );

  function hasSubnav(node?: MenuNode): node is MenuNode & { children: MenuNode[] } {
    return Boolean(node?.children && node.children.length > 0);
  }

  const isActiveLink = (href?: string) =>
    href && (pathname === href || pathname.startsWith(`${href}/`));

  const renderTopLevel = (node: MenuNode) => {
    const active = isActiveLink(node.href);
    const base = cn(
      "l-label flex items-center gap-1.5 py-2 transition-colors",
      overHero
        ? active
          ? "text-white"
          : "text-white/90 hover:text-white"
        : active
          ? "text-primary"
          : "text-foreground hover:text-primary",
    );

    if (node.children) {
      return (
        <button
          type="button"
          onClick={() => setOpenMenu(openMenu === node.id ? null : node.id)}
          className={base}
          aria-expanded={openMenu === node.id}
          aria-haspopup="true"
        >
          {node.label}
          <ChevronDown
            className={cn(
              "size-3.5 transition-transform duration-300",
              openMenu === node.id && "rotate-180",
            )}
            aria-hidden
          />
        </button>
      );
    }

    return (
      <Link href={node.href!} onMouseEnter={() => setOpenMenu(null)} className={base}>
        {node.label}
      </Link>
    );
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-colors duration-500",
          overHero
            ? "bg-gradient-to-b from-black/25 to-transparent"
            : "border-b border-border/60 bg-background/90 backdrop-blur-xl",
        )}
        onMouseLeave={closeMenu}
      >
        <nav
          className={cn(
            "mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-4 transition-[height] duration-500 ease-out sm:px-6 lg:px-8",
            headerH,
          )}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="ASTOH"
            className="group flex shrink-0 items-center gap-2.5"
            onClick={() => setMobileOpen(false)}
          >
            <span
              className={cn(
                "flex size-8 items-center justify-center rounded-full font-heading text-lg font-semibold transition-all duration-300",
                overHero
                  ? "border border-white/40 bg-white/10 text-white group-hover:border-white group-hover:bg-white group-hover:text-primary"
                  : "border border-foreground/40 bg-primary/10 text-primary group-hover:border-primary group-hover:bg-primary group-hover:text-white",
              )}
            >
              A
            </span>
            <span
              className={cn(
                "relative font-heading text-lg font-semibold tracking-[0.22em] uppercase transition-colors duration-300",
                "after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 group-hover:after:scale-x-100 rtl:after:origin-right",
                overHero ? "text-white" : "text-foreground",
              )}
            >
              Astoh
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-7 xl:flex">
            {nav.map((node) => (
              <div
                key={node.id}
                className="relative"
                onMouseEnter={() => openMenuDelayed(node.id)}
              >
                {renderTopLevel(node)}
              </div>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setSearchKey((k) => k + 1);
                setSearchOpen(true);
              }}
              aria-label={t("search")}
              className={cn(
                "inline-flex size-9 items-center justify-center rounded-full transition-colors",
                overHero
                  ? "border border-white/40 text-white hover:border-white/80 hover:text-white"
                  : "border border-foreground/25 text-foreground hover:border-primary hover:text-primary",
              )}
            >
              <Search className="size-4" aria-hidden />
            </button>

            <button
              type="button"
              onClick={onLangToggle}
              aria-label={t("language")}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-full transition-colors",
                overHero
                  ? "border border-white/40 px-3 text-white hover:border-white/80 hover:text-white"
                  : "border border-foreground/25 px-3 text-foreground hover:border-primary hover:text-primary",
              )}
            >
              <Globe className="size-4" aria-hidden />
              <span className="l-label">{locale === "en" ? "ع" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
              className={cn(
                "inline-flex size-9 items-center justify-center rounded-full transition-colors xl:hidden",
                overHero
                  ? "border border-white/40 text-white hover:border-white/80 hover:text-white"
                  : "border border-foreground/25 text-foreground hover:border-primary hover:text-primary",
              )}
            >
              <Menu className="size-4" aria-hidden />
            </button>
          </div>
        </nav>

        {/* Desktop flyout panel */}
        <AnimatePresence>
          {openMenu && hasSubnav(activeNode) ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-x-0 top-full hidden border-b border-border/60 bg-background/95 backdrop-blur-xl xl:block"
            >
              <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
                {activeNodeIsFlat ? (
                  <div className="grid grid-cols-1">
                    <div>
                      <p className="l-label mb-5 text-muted-foreground">
                        {activeNode.label}
                      </p>
                      <ul className="space-y-3">
                        {activeNode.children.map((leaf) => (
                          <li key={leaf.id}>
                            <Link
                              href={leaf.href!}
                              onClick={closeMenu}
                              className="group inline-flex items-center gap-3"
                            >
                              <span className="l-label text-foreground transition-colors group-hover:text-primary">
                                {leaf.label}
                              </span>
                              <ChevronRight
                                className="size-3.5 text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100 rtl:-scale-x-100"
                                aria-hidden
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div
                    className={cn(
                      "grid gap-10",
                      activeNode.children.some((c) => c.image)
                        ? "grid-cols-[1.2fr_1.2fr_1.2fr_1.4fr]"
                        : activeNode.children.length > 1
                          ? "grid-cols-[repeat(auto-fit,minmax(180px,1fr))]"
                          : "grid-cols-1",
                    )}
                  >
                    {activeNode.children.map((child) => {
                      if (child.image) {
                        return (
                          <div key={child.id} className="flex flex-col justify-center">
                            <p className="l-label mb-4 text-muted-foreground">
                              {child.image.eyelet}
                            </p>
                            <Link
                              href="/products"
                              onClick={closeMenu}
                              className="group relative block aspect-[16/9] overflow-hidden border border-border/60"
                            >
                              <Image
                                src={child.image.src}
                                alt={child.image.alt}
                                fill
                                sizes="320px"
                                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                              <div className="absolute inset-x-0 bottom-0 p-5">
                                <h4 className="font-heading text-lg font-medium text-white">
                                  {child.image.alt}
                                </h4>
                              </div>
                            </Link>
                          </div>
                        );
                      }

                      if (child.children) {
                        return (
                          <div key={child.id}>
                            <p className="l-label mb-5 text-muted-foreground">
                              {child.label}
                            </p>
                            <ul className="space-y-3">
                              {child.children.map((leaf) => (
                                <li key={leaf.id}>
                                  <Link
                                    href={leaf.href!}
                                    onClick={closeMenu}
                                    className="group inline-flex items-center gap-3"
                                  >
                                    <span className="l-label text-foreground transition-colors group-hover:text-primary">
                                      {leaf.label}
                                    </span>
                                    <ChevronRight
                                      className="size-3.5 text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100 rtl:-scale-x-100"
                                      aria-hidden
                                    />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      }

                      return null;
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      {/* Mobile full-screen drilldown menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[75] flex flex-col bg-background xl:hidden"
            data-lenis-prevent
          >
            <div className="flex h-[89px] items-center justify-between border-b border-border/60 px-4 sm:px-6">
              {mobileStack.length > 1 ? (
                <button
                  type="button"
                  onClick={() => setMobileStack((s) => s.slice(0, -1))}
                  aria-label="Back"
                  className="inline-flex items-center gap-2 text-foreground"
                >
                  <ChevronRight className="size-4 rotate-180 rtl:rotate-0" aria-hidden />
                  <span className="l-label">{t("back")}</span>
                </button>
              ) : (
                <p className="l-label text-muted-foreground">{t("menu")}</p>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setMobileStack(["root"]);
                }}
                aria-label="Close"
                className="inline-flex size-9 items-center justify-center rounded-full border border-foreground/25 text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <span className="sr-only">Close</span>
                <span aria-hidden className="block text-lg leading-none">✕</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-6">
              {mobileStack.length === 1 ? (
                /* Root level */
                <div className="flex flex-col gap-1">
                  {nav.map((node) => (
                    <div key={node.id}>
                      {node.children ? (
                        <button
                          type="button"
                          onClick={() => setMobileStack((s) => [...s, node.id])}
                          className="flex w-full items-center justify-between py-3"
                        >
                          <span className="l-display-4 font-heading font-medium text-foreground">
                            {node.label}
                          </span>
                          <ChevronRight
                            className="size-5 text-muted-foreground rtl:-scale-x-100"
                            aria-hidden
                          />
                        </button>
                      ) : (
                        <Link
                          href={node.href!}
                          onClick={() => {
                            setMobileOpen(false);
                            setMobileStack(["root"]);
                          }}
                          className="l-display-4 block py-3 font-heading font-medium text-foreground transition-colors hover:text-primary"
                        >
                          {node.label}
                        </Link>
                      )}
                    </div>
                  ))}

                  <div className="mt-6 border-t border-border/60 pt-6">
                    <a
                      href={whatsappLink("Hello ASTOH, I would like to request a quote.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center gap-2.5 border border-[#25D366]/50 px-6 text-[#25D366] transition-colors hover:bg-[#25D366]/10"
                    >
                      <WhatsAppIcon className="size-4" />
                      <span className="l-label">WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : (
                /* Sub level */
                <MobileSublevel
                  node={findNode(mobileStack[mobileStack.length - 1])}
                  onNavigate={() => {
                    setMobileOpen(false);
                    setMobileStack(["root"]);
                  }}
                  onPush={(id) => setMobileStack((s) => [...s, id])}
                  onHome={() => setMobileStack(["root"])}
                />
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <SearchPanel
        key={searchKey}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}

function MobileSublevel({
  node,
  onNavigate,
  onPush,
  onHome,
}: {
  node?: MenuNode;
  onNavigate: () => void;
  onPush: (id: string) => void;
  onHome: () => void;
}) {
  const t = useTranslations("nav");

  if (!node?.children) return null;

  return (
    <div className="flex flex-col gap-1">
      <p className="l-label mb-4 text-muted-foreground">{node.label}</p>
      {node.children.map((child) => {
        if (child.image) return null;
        if (child.children) {
          return (
            <button
              key={child.id}
              type="button"
              onClick={() => onPush(child.id)}
              className="flex w-full items-center justify-between py-3"
            >
              <span className="text-lg font-medium text-foreground">
                {child.label}
              </span>
              <ChevronRight
                className="size-5 text-muted-foreground rtl:-scale-x-100"
                aria-hidden
              />
            </button>
          );
        }
        return (
          <Link
            key={child.id}
            href={child.href!}
            onClick={onNavigate}
            className="py-3 text-lg font-medium text-foreground transition-colors hover:text-primary"
          >
            {child.label}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={onHome}
        className="mt-8 inline-flex items-center gap-2 text-muted-foreground"
      >
        <span className="l-label">{t("backHome")}</span>
      </button>
    </div>
  );
}
