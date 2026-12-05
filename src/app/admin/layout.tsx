import type { Metadata } from "next";
import { Alexandria } from "next/font/google";
import "../astoh.css";

const alexandria = Alexandria({ subsets: ["arabic", "latin"], variable: "--f-ar", display: "swap", preload: false });

export const metadata: Metadata = {
  title: "ASTOH Dashboard",
  robots: { index: false, follow: false },
  icons: { icon: "/logo.png" },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={alexandria.variable}>
      <body>{children}</body>
    </html>
  );
}
