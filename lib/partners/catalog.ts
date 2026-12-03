export const PARTNER_IDS = ["atlasfood", "sulavco"] as const;

export type PartnerId = (typeof PARTNER_IDS)[number];

export const PARTNER_ASSETS: Record<PartnerId, { logo: string; website: string }> = {
  atlasfood: {
    logo: "/partners/atlasfood-logo.png",
    website: "https://atlasfood.dk",
  },
  sulavco: {
    logo: "/partners/sulavco-logo.png",
    website: "https://www.sulavco.com",
  },
};

export const LOCAL_PARTNER_IDS = ["veyseloglu", "tamstore"] as const;

export type LocalPartnerId = (typeof LOCAL_PARTNER_IDS)[number];

export const LOCAL_PARTNER_ASSETS: Record<LocalPartnerId, { logo: string; website: string }> = {
  veyseloglu: {
    logo: "/partners/local/veyseloglu.png",
    website: "https://www.veyseloglu.az/en",
  },
  tamstore: {
    logo: "/partners/local/tamstore.png",
    website: "https://www.tamstore.az/en",
  },
};
