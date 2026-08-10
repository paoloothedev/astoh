export type DownloadItem = {
  slug: string;
  titleKey: string;
  fileKey: string;
  format: string;
  size: string;
};

export const downloads: DownloadItem[] = [
  { slug: "technical-guide", titleKey: "d1Title", fileKey: "d1File", format: "PDF", size: "2.4 MB" },
  { slug: "installation-guide", titleKey: "d2Title", fileKey: "d2File", format: "PDF", size: "1.8 MB" },
  { slug: "care-and-maintenance", titleKey: "d3Title", fileKey: "d3File", format: "PDF", size: "1.2 MB" },
  { slug: "fabrication-guide", titleKey: "d4Title", fileKey: "d4File", format: "PDF", size: "3.1 MB" },
];
