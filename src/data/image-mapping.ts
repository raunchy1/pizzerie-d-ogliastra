/**
 * Mapping document: which Instagram post goes to which section.
 * Source: @pizzeria_da_andre_e_miry
 */
export const imageMapping = {
  hero: { source: "Pizza Campana", file: "ig_02" },
  pizza: { source: "Primavera", file: "ig_03" },
  "pizza-signature": { source: "Campana", file: "ig_02" },
  ingredients: { source: "Misto terra (salumi)", file: "ig_01" },
  desserts: { source: "Dolce al cioccolato", file: "ig_05" },
  dining: { source: "Antipasti mare/verdure", file: "ig_07" },
  kitchen: { source: "Fritti in cucina", file: "ig_08" },
  detail: { source: "Menu pizzeria", file: "ig_06" },
  atmosphere: { source: "Preparazione in cucina", file: "ig_07" },
  oven: { source: "Pizza Campana (forno)", file: "ig_02" },
  "wood-fire": { source: "Pizza Solare", file: "ig_04" },
  drinks: { source: "Misto terra", file: "ig_01" },
  team: { source: "Bancone preparazione", file: "ig_07" },
  interior: { source: "Bancone preparazione", file: "ig_07" },
  exterior: { source: "Da inserire", file: "pending" },
  terrace: { source: "Da inserire", file: "pending" },
} as const;