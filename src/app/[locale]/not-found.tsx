import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";

import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("common");

  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-4 pt-24 text-center">
      <p className="bg-grid relative flex size-40 items-center justify-center rounded-full border border-primary/20 font-heading text-7xl font-medium text-primary">
        404
      </p>
      <h1 className="mt-8 font-heading text-3xl font-medium sm:text-4xl">
        {t("notFound")}
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">{t("notFoundHint")}</p>
      <Link
        href="/"
        className="group mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/85"
      >
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5" />
        {t("backHome")}
      </Link>
    </section>
  );
}
