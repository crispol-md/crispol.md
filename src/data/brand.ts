const NORMALIZED_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://crispol.md")
  .trim()
  .replace(/^http:\/\//i, "https://")
  .replace(/^https:\/\/www\./i, "https://")
  .replace(/\/+$/, "");

export const BRAND = {
  name: "Crispol",
  legalName: "CRISPOL SRL",
  idno: "1003602009025",
  foundedYear: 1990,
  registeredYear: 1997,
  piecesProduced: "42 000+",
  siteUrl: NORMALIZED_SITE_URL,
  domain: "crispol.md",
  phoneDisplay: "+373 78 128 316",
  phoneRaw: "+37378128316",
  telHref: "tel:+37378128316",
  whatsappUrl: "https://wa.me/37378128316",
  telegramUrl: "https://t.me/cernavation",
  telegramBotUsername: "crispol_bot",
  telegramBotUrl: "https://t.me/crispol_bot",
  viberUrl: "viber://chat?number=%2B37378128316",
  catalog999Ru: "https://999.md/ru/profile/crispol-md",
  catalog999Ro: "https://999.md/ro/profile/crispol-md",
  instagramUrl: "https://www.instagram.com/crispol.md/",
  facebookUrl: "https://www.facebook.com/crispol.mobila/",
  tiktokUrl: "https://www.tiktok.com/@crispol.md",
  youtubeUrl: "https://www.youtube.com/channel/UCbCcRUMVsXPtKYZlRueMrxg",
  xUrl: "https://x.com/crispol_md",
  city: {
    ru: "Бельцы · Кишинёв, Молдова",
    ro: "Bălți · Chișinău, Moldova",
  },
  factoryAddress: {
    ru: "г. Бельцы, ул. Пушкина 98",
    ro: "Bălți, str. Pușkin 98",
  },
  chisinauPickup: {
    ru: "Кишинёв, Calea Orheiului",
    ro: "Chișinău, Calea Orheiului",
  },
  freeDeliveryNote: {
    ru: "Бесплатная доставка до подъезда в Бельцы и Кишинёв · По Молдове 9 MDL/км в одну сторону",
    ro: "Livrare gratuită până la scară în Bălți și Chișinău · În restul Moldovei 9 MDL/km într-un sens",
  },
  workingHours: {
    ru: "Пн-Вс: 09:00 - 20:00",
    ro: "Lun-Dum: 09:00 - 20:00",
  },
} as const;
