export type DownloadItem = {
  slug: string;
  titleKey: string;
  fileKey: string;
  href: string;
  format: string;
  size: string;
};

export const downloads: DownloadItem[] = [
  { slug: "technical-guide", titleKey: "d1Title", fileKey: "d1File", href: "/downloads/technical-guide.pdf", format: "PDF", size: "2.4 MB" },
  { slug: "installation-guide", titleKey: "d2Title", fileKey: "d2File", href: "/downloads/installation-guide.pdf", format: "PDF", size: "1.8 MB" },
  { slug: "care-and-maintenance", titleKey: "d3Title", fileKey: "d3File", href: "/downloads/care-and-maintenance.pdf", format: "PDF", size: "1.2 MB" },
  { slug: "fabrication-guide", titleKey: "d4Title", fileKey: "d4File", href: "/downloads/fabrication-guide.pdf", format: "PDF", size: "3.1 MB" },
  { slug: "company-profile", titleKey: "d5Title", fileKey: "d5File", href: "/downloads/company-profile.pdf", format: "PDF", size: "2.8 MB" },
  { slug: "certificates", titleKey: "d6Title", fileKey: "d6File", href: "/downloads/certificates.pdf", format: "PDF", size: "4.2 MB" },
];