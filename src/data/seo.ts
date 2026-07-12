import { business } from "./business";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? business.website;

export const siteConfig = {
  name: business.fullName,
  shortName: business.name,
  url: siteUrl,
  locale: "it_IT",
  title: `${business.fullName} · Pizza Artigianale a Tertenia, Sardegna`,
  description:
    "Pizzeria d'Ogliastra da André e Miry — pizza artigianale nel cuore di Tertenia. Forno a legna, impasto a lunga lievitazione, ospitalità sarda. Prenota il tuo tavolo.",
  keywords: [
    "pizzeria Tertenia",
    "pizza Sardegna",
    "pizzeria Ogliastra",
    "André e Miry",
    "pizza artigianale Tertenia",
    "forno a legna Tertenia",
    "ristorante Tertenia",
    "pizza da asporto Ogliastra",
    "prenotazione pizzeria Sardegna",
    "cena Tertenia",
    "migliore pizzeria Ogliastra",
  ],
  ogImage: "/images/slots/hero-pizza.jpg",
  twitterHandle: "",
} as const;

export function getRestaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: business.fullName,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    url: siteConfig.url,
    telephone: business.phone,
    email: business.email,
    priceRange: business.priceRangeSymbol,
    servesCuisine: business.cuisine,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: "IT",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.coordinates.lat,
      longitude: business.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "18:30",
        closes: "22:30",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "160",
      bestRating: "5",
    },
    acceptsReservations: true,
    menu: `${siteConfig.url}/menu`,
    sameAs: [business.social.facebook, business.social.instagram].filter(Boolean),
  };
}

export function getBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}