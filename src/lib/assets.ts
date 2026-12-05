// Image reference -> URL. Accepts an ASSETMAP key, a path, an http(s) URL or a data URL.
export const ASSETMAP: Record<string, string> = {
  "8e796c055e333d4a28be5760f6fd0a80": "/assets/img/logo-horizontal-black.webp",
  "a694ec6c230032874b006ee5218004fb": "/assets/img/logo-horizontal-white.webp",
  "e1dec387b41c6481d033268287e1083b": "/assets/img/wordmark-black.webp",
  "96c51b044a3149ad44f8ab2402afe699": "/assets/img/wordmark-white.webp",
  "6051bc387163939a82fe632fb7091d45": "/assets/img/slabs-atlas.webp",
  "9297c617ce528420226e7b4fb2a7f87a": "/assets/img/kitchen.webp",
  "fa9c1e2c5c007d1c7c647cacc2720d7b": "/assets/img/interior.webp",
  "1530c3ef23b8da91290951c670459be5": "/assets/img/tech-panel.webp",
  "58a8398ff0a6c5e09af7a23ee44cfb93": "/assets/img/tech-cnc.webp",
  "42964c56a52ccc3c0ce8901b75037673": "/assets/img/swatch-calacatta-mediceo.webp",
  "62cb9b07933c1a2950a11811be16c5bf": "/assets/img/swatch-sahara-noir-extra.webp",
  "f2174050bda7728f2222d952df5e6531": "/assets/img/swatch-statuario-altissimo.webp",
  "98ca95978d7b6d53f6385bbd34cfd55f": "/assets/img/swatch-noir-desir.webp",
  "43b39e9fdead64f9b380964388664774": "/assets/img/swatch-bianco-statuario-venato.webp",
  "77408f871cc2d0064672f1f6cd091c45": "/assets/img/bg-statuario-altissimo.webp",
  "208bd412596c4d18d44c85a696bdf38a": "/assets/img/bg-calacatta-mediceo.webp",
  "959d70074454a20d8b65fc5d3abe7e9d": "/assets/img/bg-sahara-noir-extra.webp",
  "27a190f5ed82c5e11d2f610526c633d9": "/assets/img/bg-noir-desir.webp",
  "445f32eabc1bfd5b570893197c09b541": "/assets/img/bg-bianco-statuario-venato.webp",
};

export const IMG = {
  logoB: "8e796c055e333d4a28be5760f6fd0a80",
  logoW: "a694ec6c230032874b006ee5218004fb",
  kitchen: "9297c617ce528420226e7b4fb2a7f87a",
  interior: "fa9c1e2c5c007d1c7c647cacc2720d7b",
  techPanel: "1530c3ef23b8da91290951c670459be5",
  techCnc: "58a8398ff0a6c5e09af7a23ee44cfb93",
} as const;

export const B = (id?: string | null): string =>
  typeof id === "string" && (id.startsWith("data:") || id.startsWith("http") || id.startsWith("/"))
    ? id
    : (id && ASSETMAP[id]) || "";

export const SLAB_AREA = 5.2488; // 1620 x 3240 mm in m²
