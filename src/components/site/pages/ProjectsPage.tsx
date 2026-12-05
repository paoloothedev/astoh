import { loc, makeTx, pad } from "@/lib/i18n";
import type { Lang } from "@/lib/texts";
import type { Content } from "@/lib/types";
import { PageHero, v } from "../ui";

export default function ProjectsPage({ lang, c }: { lang: Lang; c: Content }) {
  const tx = makeTx(lang, c.texts);
  const list = c.projects.filter((p) => p.status !== "draft");
  return (
    <>
      <PageHero lang={lang} tx={tx} crumb={tx("pProjects")} title={tx("projPageTitle")} sub={tx("projPageSub")} />
      <section className="sec">
        <div className="wrap">
          <div className="grid2">
            {list.map((p, i) => {
              const tags = loc(lang, p, "scope").split(/[,،]/).map((x) => x.trim()).filter(Boolean);
              return (
                <article className="proj rv" style={v("i", i % 4)} key={p.id}>
                  <span className="proj-n">{pad(i + 1)}</span>
                  <h3 className="proj-t">{loc(lang, p, "name")}</h3>
                  <div className="proj-m">{tags.map((g) => <span className="tag" key={g}>{g}</span>)}</div>
                  <p className="proj-c">{tx("contractor")}: {p.contractor || ""}</p>
                  <span className="bar2"></span>
                </article>
              );
            })}
          </div>
          <p className="lead rv" style={{ marginTop: 56 }}>{tx("projNote")}</p>
        </div>
      </section>
    </>
  );
}
