export const SUBJECT_OPTIONS = [
  "Sales",
  "Tours & Event",
  "Isola Training",
  "Other",
] as const;

export type Subject = (typeof SUBJECT_OPTIONS)[number];

export const CONTACT_EMAIL = "info@cantinebalitawine.com";

export const CONTACT_PHONE = "+628113970051";
export const CONTACT_PHONE_TEL = "+628113970051";

export const WHATSAPP_PRIMARY_DISPLAY = "+628113970051";
export const WHATSAPP_PRIMARY_URL = "https://wa.me/628113970051";

export const WHATSAPP_SECONDARY_DISPLAY = "+628113970062";
export const WHATSAPP_SECONDARY_URL = "https://wa.me/628113970062";

export interface ContactDetailItem {
  label: string;
  value: string;
  href?: string;
  layout?: "stack" | "pair";
  secondaryValue?: string;
  secondaryHref?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}

export const CONTACT_DETAILS: ContactDetailItem[] = [
  {
    label: "Winery",
    value: "Tajun, Kec. Kubutambahan, Kabupaten Buleleng, Bali 81172",
  },
  {
    label: "Distributor",
    value:
      "Jl. Gn. Tangkuban Perahu No.1A, Kerobokan Kelod, Kec. Kuta Utara, Kabupaten Badung, Bali 80361",
  },
  {
    label: "Open Hours",
    value: "09:00 — 18:00 (Monday — Friday)",
  },
  {
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    label: "WhatsApp",
    layout: "pair",
    primaryLabel: "",
    value: WHATSAPP_SECONDARY_DISPLAY,
    href: WHATSAPP_SECONDARY_URL,
    secondaryLabel: "",
    secondaryValue: WHATSAPP_PRIMARY_DISPLAY,
    secondaryHref: WHATSAPP_PRIMARY_URL,
  },
];
