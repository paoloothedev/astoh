import { makeTx } from "@/lib/i18n";
import { T, type Lang } from "@/lib/texts";
import type { Content } from "@/lib/types";
import { PageHero, v } from "../ui";
import ContactForm from "./ContactForm";

export default function ContactPage({ lang, c }: { lang: Lang; c: Content }) {
  const tx = makeTx(lang, c.texts);
  const s = c.site, ar = lang === "ar", t = T[lang];
  const k = t.infoK as string[];
  const infos: [string, string, string][] = [
    [k[0], (ar ? s.headAr : s.headEn) || "", ""],
    [k[1], (ar ? s.factoriesAr : s.factoriesEn) || "", ""],
    [k[2], (ar ? s.showroomsAr : s.showroomsEn) || "", ""],
    [k[3], (s.emailSales || "") + " · " + (s.emailGeneral || ""), "ltr"],
    [k[4], s.phone || "", "ltr"],
    [k[5], (ar ? s.hoursAr : s.hoursEn) + ". " + (ar ? s.hours2Ar : s.hours2En), ""],
    [k[6], s.web || "", "ltr"],
  ];
  const labels = {
    name: tx("fName"), phone: tx("fPhone"), mail: tx("fMail"), type: tx("fType"), msg: tx("fMsg"),
    wa: ar ? "إرسال عبر واتساب" : "Send via WhatsApp", ml: ar ? "إرسال بالبريد" : "Send by email",
  };
  return (
    <>
      <PageHero lang={lang} tx={tx} crumb={tx("pContact")} title={tx("contactPageTitle")} sub={tx("contactPageSub")} />
      <section className="sec">
        <div className="wrap cols2">
          <ContactForm labels={labels} types={t.types as string[]} whatsapp={s.whatsapp || ""} email={s.emailSales || ""} />
          <div>
            {infos.map((r, i) => (
              <div className="info rv" style={v("i", i % 4)} key={r[0]}><h4>{r[0]}</h4><p className={r[2]}>{r[1]}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
