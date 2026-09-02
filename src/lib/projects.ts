export type Project = {
  slug: string;
  titleKey: string;
  locationKey: string;
  categoryKey: string;
  image: string;
};

export const projects: Project[] = [
  {
    slug: "jeddah-private-villa",
    titleKey: "p1Title",
    locationKey: "p1Location",
    categoryKey: "p1Category",
    image: "https://www.laminam.com/wp-content/uploads/2023/09/PrivateHouse-VillaEmerald-Italy2.jpg",
  },
  {
    slug: "riyadh-corporate-hq",
    titleKey: "p2Title",
    locationKey: "p2Location",
    categoryKey: "p2Category",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/ExternalFacade-KeytelOffices-Italy2.jpg",
  },
  {
    slug: "dammam-waterfront-residence",
    titleKey: "p3Title",
    locationKey: "p3Location",
    categoryKey: "p3Category",
    image: "https://www.laminam.com/wp-content/uploads/2023/09/PrivateHouse-VillaBlueCoast-France2.jpg",
  },
  {
    slug: "al-ula-boutique-hotel",
    titleKey: "p4Title",
    locationKey: "p4Location",
    categoryKey: "p4Category",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/Hotel-AlFayaLodge-UAE4.jpg",
  },
  {
    slug: "jeddah-penthouse",
    titleKey: "p5Title",
    locationKey: "p5Location",
    categoryKey: "p5Category",
    image: "https://www.laminam.com/wp-content/uploads/2023/09/PrivateHouse-PrivateHouseScandicciInternal-External-Italy10.jpg",
  },
  {
    slug: "eastern-province-showroom",
    titleKey: "p6Title",
    locationKey: "p6Location",
    categoryKey: "p6Category",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/Kitchen-Euromobil-FlagShipStore4.jpg",
  },
  {
    slug: "novotel-hotel",
    titleKey: "p7Title",
    locationKey: "p7Location",
    categoryKey: "p7Category",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/Hotel-HotelMajestic-Italy3.jpg",
  },
  {
    slug: "roshn-garden-villas",
    titleKey: "p8Title",
    locationKey: "p8Location",
    categoryKey: "p8Category",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/PrivateHouse-VillaTigertail-USA4.jpg",
  },
  {
    slug: "sedra-2-offices",
    titleKey: "p9Title",
    locationKey: "p9Location",
    categoryKey: "p9Category",
    image: "https://www.laminam.com/wp-content/uploads/2023/09/Flooring-OfficeBuildingRimini-Italy2.jpg",
  },
  {
    slug: "king-salman-park",
    titleKey: "p10Title",
    locationKey: "p10Location",
    categoryKey: "p10Category",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/ExternalFacade-BeijingWinterOlympicsPlaza-China.jpg",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
