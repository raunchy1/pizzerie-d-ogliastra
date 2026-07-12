export const business = {
  name: "Pizzeria d'Ogliastra",
  fullName: "Pizzeria d'Ogliastra da André e Miry",
  owners: ["André", "Miry"],
  tagline: "L'arte della pizza, il calore dell'Ogliastra",
  description:
    "Nel cuore di Tertenia, André e Miry trasformano ogni sera in un rituale di sapori: impasto lievitato con pazienza, ingredienti scelti uno per uno, e un'accoglienza che sa di casa.",
  category: "Pizzeria",
  cuisine: ["Pizza artigianale", "Cucina italiana", "Tradizione sarda"],
  address: {
    street: "Via Guevara Che, 3",
    city: "Tertenia",
    province: "OG",
    region: "Sardegna",
    country: "Italia",
    postalCode: "08047",
    full: "Via Guevara Che, 3, 08047 Tertenia (OG), Sardegna, Italia",
  },
  coordinates: { lat: 39.6928868, lng: 9.580479 },
  phone: "+39 324 927 8017",
  whatsapp: "393249278017",
  email: "info@pizzeriaogliastra.it",
  website: "https://pizzeriaogliastra.it",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100083232169463",
    instagram: "https://www.instagram.com/pizzeria_da_andre_e_miry/",
  },
  priceRange: "€10–€20",
  priceRangeSymbol: "€€",
  features: [
    "Posti a sedere all'aperto",
    "Carte di credito accettate",
    "Cibo da asporto",
    "Prenotazione",
    "Accessibile in sedia a rotelle",
    "Parcheggio",
  ],
  services: ["Cena", "Asporto", "Prenotazione tavoli"],
  atmosphere: ["Accogliente", "Conviviale", "Autentico"],
  foodStyle: "Pizza artigianale con impasto a lunga lievitazione e forno a legna",
} as const;

export const openingHours = [
  { day: "Lunedì", short: "Lun", hours: "Chiuso", closed: true },
  { day: "Martedì", short: "Mar", hours: "18:30 – 22:30", closed: false },
  { day: "Mercoledì", short: "Mer", hours: "18:30 – 22:30", closed: false },
  { day: "Giovedì", short: "Gio", hours: "18:30 – 22:30", closed: false },
  { day: "Venerdì", short: "Ven", hours: "18:30 – 22:30", closed: false },
  { day: "Sabato", short: "Sab", hours: "18:30 – 22:30", closed: false },
  { day: "Domenica", short: "Dom", hours: "18:30 – 22:30", closed: false },
] as const;

export const ratings = {
  google: { score: 4.9, count: 160 },
  tripadvisor: { score: 4.7, count: 14 },
  average: 4.8,
} as const;