"use client";

import { useLocale } from "next-intl";
import { Languages } from "lucide-react";

import { usePathname, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const next = locale === "en" ? "ar" : "en";
  const label = next === "ar" ? "ع" : "EN";

  function onToggle() {
    const query = Object.fromEntries(
      new URLSearchParams(window.location.search).entries(),
    );
    router.replace({ pathname, query }, { locale: next });
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onToggle}
      aria-label={next === "ar" ? "Switch to Arabic" : "Switch to English"}
      title={next === "ar" ? "عربي" : "English"}
      className="min-w-14 justify-center gap-1.5"
    >
      <Languages className="size-4" />
      <span className="w-5 text-center font-semibold">{label}</span>
    </Button>
  );
}
