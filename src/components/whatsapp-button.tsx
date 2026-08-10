"use client";

import { WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(
        "Hello ASTOH, I would like to request a quote for a stone product.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      data-cursor=""
      className="group fixed bottom-6 end-6 z-[60] inline-flex size-13 items-center justify-center rounded-full border border-[#25D366]/60 bg-[#25D366]/15 text-[#25D366] shadow-lg shadow-emerald-950/40 backdrop-blur transition-all duration-300 hover:bg-[#25D366] hover:text-white"
    >
      <WhatsAppIcon className="size-6 transition-transform duration-300 group-hover:rotate-12" />
    </a>
  );
}
