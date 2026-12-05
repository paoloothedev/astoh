import { makeTx } from "@/lib/i18n";
import { T, type Lang } from "@/lib/texts";
import type { Content } from "@/lib/types";
import { PageHero } from "../ui";
import ProductsView from "./ProductsView";

export default function ProductsPage({ lang, c }: { lang: Lang; c: Content }) {
  const tx = makeTx(lang, c.texts);
  const t = T[lang];
  return (
    <>
      <PageHero
        lang={lang}
        tx={tx}
        crumb={tx("pProducts")}
        title={tx("prodTitle")}
        sub={tx("prodSub")}
        extra={
          <div className="specs in" style={{ ["--d" as string]: 3 }}>
            {(t.specs as { v: string; l: string }[]).map((s) => (
              <div className="spec" key={s.l}><b>{s.v}</b><span>{s.l}</span></div>
            ))}
          </div>
        }
      />
      <ProductsView lang={lang} products={c.products} site={c.site} texts={c.texts} />
    </>
  );
}
