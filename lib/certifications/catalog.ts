export const CERTIFICATE_IDS = ["aqta", "iso-22000"] as const;

export type CertificateId = (typeof CERTIFICATE_IDS)[number];

export const CERTIFICATE_ASSETS: Record<CertificateId, { image: string; pdf: string }> = {
  aqta: {
    image: "/certifications/images/aqta-compliance.jpeg",
    pdf: "/certifications/aqta-compliance.pdf",
  },
  "iso-22000": {
    image: "/certifications/images/iso-22000-certificate.png",
    pdf: "/certifications/iso-22000-certificate.pdf",
  },
};

export function getCertificateAsset(id: CertificateId) {
  return CERTIFICATE_ASSETS[id];
}
