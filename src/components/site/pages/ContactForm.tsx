"use client";

import { useState } from "react";
import { Arrow } from "../ui";

type Labels = { name: string; phone: string; mail: string; type: string; msg: string; wa: string; ml: string };

export default function ContactForm({ labels, types, whatsapp, email }: { labels: Labels; types: string[]; whatsapp: string; email: string }) {
  const [f, setF] = useState({ name: "", phone: "", mail: "", type: types[0] ?? "", msg: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF((p) => ({ ...p, [k]: e.target.value }));

  const save = async () => {
    if (!f.msg.trim()) return;
    const { supabaseBrowser } = await import("@/lib/supabase");
    supabaseBrowser()
      .from("leads")
      .insert({ name: f.name.trim() || "-", email: f.mail.trim() || null, phone: f.phone.trim() || null, message: `${f.type}: ${f.msg}`.trim().slice(0, 4000) })
      .then(() => {});
  };
  const msg = `${f.type}\n${f.name} — ${f.phone} — ${f.mail}\n${f.msg}`;
  const waHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;
  const mlHref = `mailto:${email}?subject=${encodeURIComponent("ASTOH — " + f.type)}&body=${encodeURIComponent(msg)}`;

  return (
    <div className="cform rv">
      <div className="f2">
        <div className="fld"><label htmlFor="f-name">{labels.name}</label><input id="f-name" className="inp" type="text" autoComplete="name" value={f.name} onChange={set("name")} /></div>
        <div className="fld"><label htmlFor="f-phone">{labels.phone}</label><input id="f-phone" className="inp" type="tel" autoComplete="tel" style={{ direction: "ltr", textAlign: "start" }} value={f.phone} onChange={set("phone")} /></div>
      </div>
      <div className="fld"><label htmlFor="f-mail">{labels.mail}</label><input id="f-mail" className="inp" type="email" autoComplete="email" style={{ direction: "ltr", textAlign: "start" }} value={f.mail} onChange={set("mail")} /></div>
      <div className="fld"><label htmlFor="f-type">{labels.type}</label><select id="f-type" className="inp" value={f.type} onChange={set("type")}>{types.map((x) => <option key={x}>{x}</option>)}</select></div>
      <div className="fld"><label htmlFor="f-msg">{labels.msg}</label><textarea id="f-msg" className="inp" value={f.msg} onChange={set("msg")} /></div>
      <div className="row">
        <a className="btn btn-p" href={waHref} target="_blank" rel="noopener" onClick={save}><span>{labels.wa}</span><Arrow /></a>
        <a className="btn btn-g" href={mlHref} onClick={save}><span>{labels.ml}</span></a>
      </div>
    </div>
  );
}
