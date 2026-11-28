export const brand = {
  name: "Imperial Signature",
  shortName: "IS",
  country: "Nigeria",
  city: "Lagos",
  category: "Unisex clothings & perfumes",
  slogan: "Make A Statement",
  tagline: "Be Elegant. Be Remarkable. Be Unforgettable.",
  taglineFr: "Soyez élégant. Soyez remarquables. Soyez inoubliables.",
  pillars: [
    { id: "fashion", label: "Fashion for all" },
    { id: "fragrances", label: "Luxury fragrances" },
    { id: "quality", label: "Premium quality" },
    { id: "style", label: "Timeless style" },
  ],
  positioning:
    "Unisex clothings and perfumes — fashion for all, luxury fragrances, premium quality, and timeless style.",
  vision:
    "To become a recognised and trusted fashion and fragrance brand known for elegance, quality and exceptional customer experience.",
  mission:
    "To provide stylish unisex clothing under our own brand and luxury fragrances while making elegance accessible through excellent products and service.",
} as const;

export const contact = {
  phone: "+234 913 889 5565",
  phoneHref: "tel:+2349138895565",
  whatsapp: "+234 913 889 5565",
  whatsappHref: "https://wa.me/2349138895565",
  tiktok: "IMPERIAL SIGNATURE",
  tiktokHref: "https://www.tiktok.com/@imperialsignature",
  instagram: "IMPERIAL SIGNATURE",
  instagramHref: "https://www.instagram.com/imperialsignature",
  city: "Lagos, Nigeria",
} as const;

export const channels = [
  { id: "whatsapp", label: "WhatsApp", value: contact.whatsapp, href: contact.whatsappHref },
  { id: "phone", label: "Phone", value: contact.phone, href: contact.phoneHref },
  { id: "tiktok", label: "TikTok", value: contact.tiktok, href: contact.tiktokHref },
  { id: "instagram", label: "Instagram", value: contact.instagram, href: contact.instagramHref },
] as const;
