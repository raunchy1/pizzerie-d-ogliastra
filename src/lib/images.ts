import type { ImageSlot, ImageSlotId } from "@/data/images";
import { imageSlots } from "@/data/images";

/**
 * Image pipeline — prefers owner/social assets (.jpg/.webp) over SVG placeholders.
 * Photos sourced from @pizzeria_da_andre_e_miry Instagram (public posts).
 */

const POPULATED_SLOTS = new Set<ImageSlotId>([
  "hero",
  "kitchen",
  "chef",
  "pizza",
  "pizza-signature",
  "desserts",
  "atmosphere",
  "team",
  "ingredients",
  "oven",
  "wood-fire",
  "dining",
  "detail",
  "instagram-1",
  "instagram-2",
  "instagram-3",
  "instagram-4",
  "instagram-5",
  "instagram-6",
]);

const SLOT_SRC: Partial<Record<ImageSlotId, string>> = {
  hero: "/images/slots/hero-pizza.jpg",
};

export function getImageSrc(slot: ImageSlot): string {
  if (POPULATED_SLOTS.has(slot.id)) {
    return SLOT_SRC[slot.id] ?? `/images/slots/${slot.id}.jpg`;
  }
  return slot.placeholder;
}

export function getImagePath(id: ImageSlotId): string {
  return `/images/slots/${id}.jpg`;
}

export function resolveSlot(id: ImageSlotId) {
  const slot = imageSlots[id];
  return {
    ...slot,
    resolvedSrc: getImageSrc(slot),
  };
}

export const aspectClasses: Record<ImageSlot["aspect"], string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  cinematic: "aspect-[21/9] md:aspect-[16/9]",
};