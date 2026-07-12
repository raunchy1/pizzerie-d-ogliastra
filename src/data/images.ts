/**
 * Image slot architecture — replace `src` with owner-approved assets.
 * Drop files into public/images/slots/ keeping the same filenames.
 */

export type ImageSlotId =
  | "hero"
  | "interior"
  | "exterior"
  | "kitchen"
  | "chef"
  | "pizza"
  | "pizza-signature"
  | "desserts"
  | "drinks"
  | "terrace"
  | "atmosphere"
  | "team"
  | "ingredients"
  | "oven"
  | "wood-fire"
  | "dining"
  | "detail"
  | "instagram-1"
  | "instagram-2"
  | "instagram-3"
  | "instagram-4"
  | "instagram-5"
  | "instagram-6";

export interface ImageSlot {
  id: ImageSlotId;
  label: string;
  category: string;
  /** Owner-approved image path — replace placeholder when ready */
  src: string;
  placeholder: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square" | "cinematic";
  priority?: boolean;
}

const slot = (
  id: ImageSlotId,
  label: string,
  category: string,
  alt: string,
  aspect: ImageSlot["aspect"],
  priority = false
): ImageSlot => ({
  id,
  label,
  category,
  src: `/images/slots/${id}.jpg`,
  placeholder: `/images/slots/${id}.svg`,
  alt,
  aspect,
  priority,
});

export const imageSlots: Record<ImageSlotId, ImageSlot> = {
  hero: slot("hero", "Hero principale", "hero", "Pizza Campana — specialità della casa", "cinematic", true),
  interior: slot("interior", "Interno sala", "ambiente", "Interno sala — foto da inserire", "landscape"),
  exterior: slot("exterior", "Esterno", "ambiente", "Esterno locale — foto da inserire", "portrait"),
  kitchen: slot("kitchen", "Cucina", "cucina", "Fritti e preparazioni in cucina", "landscape"),
  chef: slot("chef", "Chef al lavoro", "team", "Pizza Campana appena sfornata", "portrait"),
  pizza: slot("pizza", "Pizza", "cibo", "Pizza Primavera con rucola e pomodorini", "square"),
  "pizza-signature": slot("pizza-signature", "Pizza signature", "cibo", "Pizza Campana con burrata e verdure", "landscape"),
  desserts: slot("desserts", "Dolci", "cibo", "Dolce al cioccolato con granella", "square"),
  drinks: slot("drinks", "Antipasti", "cibo", "Misto terra — salumi, formaggi e olive", "portrait"),
  terrace: slot("terrace", "Terrazza", "ambiente", "Terrazza — foto da inserire", "landscape"),
  atmosphere: slot("atmosphere", "Atmosfera serale", "ambiente", "Preparazione antipasti in cucina", "cinematic"),
  team: slot("team", "André e Miry", "team", "Bancone di preparazione — atmosfera della cucina", "portrait"),
  ingredients: slot("ingredients", "Ingredienti", "ingredienti", "Misto terra — salumi e formaggi sardi", "landscape"),
  oven: slot("oven", "Forno", "cucina", "Pizza con crosta dorata dal forno a legna", "portrait"),
  "wood-fire": slot("wood-fire", "Fuoco del forno", "cucina", "Pizza Solare — cottura artigianale", "cinematic"),
  dining: slot("dining", "Tavoli", "ambiente", "Antipasti di mare e verdure in preparazione", "landscape"),
  detail: slot("detail", "Dettaglio", "ambiente", "Menu pizzeria d'Ogliastra", "square"),
  "instagram-1": slot("instagram-1", "Instagram 1", "social", "Pizza Solare — post Instagram", "square"),
  "instagram-2": slot("instagram-2", "Instagram 2", "social", "Pizza Campana — post Instagram", "portrait"),
  "instagram-3": slot("instagram-3", "Instagram 3", "social", "Pizza Primavera — post Instagram", "landscape"),
  "instagram-4": slot("instagram-4", "Instagram 4", "social", "Misto terra — post Instagram", "square"),
  "instagram-5": slot("instagram-5", "Instagram 5", "social", "Dolce al cioccolato — post Instagram", "portrait"),
  "instagram-6": slot("instagram-6", "Instagram 6", "social", "Fritti in cucina — post Instagram", "landscape"),
};

export const instagramSlots = [
  imageSlots["instagram-1"],
  imageSlots["instagram-2"],
  imageSlots["instagram-3"],
  imageSlots["instagram-4"],
  imageSlots["instagram-5"],
  imageSlots["instagram-6"],
];

export function getSlot(id: ImageSlotId): ImageSlot {
  return imageSlots[id];
}