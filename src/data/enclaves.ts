import type { Enclave } from "@/types/property";

/**
 * Fictional Philippine residential enclaves used to structure editorial discovery.
 */
export const ENCLAVES: Enclave[] = [
  {
    slug: "veranda-grove",
    name: "Veranda Grove",
    region: "South Metro",
    tagline: "Canopy-shaded landed enclaves & courtyard residences",
    description:
      "A fictional low-density garden village characterized by mature acacia canopies, generous corner lots, and modern tropical courtyard homes built for multi-generational calm.",
    image: "/images/properties/narra-courtyard-hero.jpg",
    imageAlt: "Double-height modern tropical residence opening onto a lush palm courtyard in Veranda Grove",
  },
  {
    slug: "aurelia-skyline",
    name: "Aurelia Skyline",
    region: "Metro Core",
    tagline: "Private-lift penthouses & curated executive leases",
    description:
      "A fictional high-altitude residential district offering acoustic serenity above the financial core, walking access to galleries and dining, and turnkey residences for global principals.",
    image: "/images/properties/skyline-penthouse.jpg",
    imageAlt: "Twilight skyline penthouse living room in Aurelia Skyline",
  },
  {
    slug: "solstice-highlands",
    name: "Solstice Highlands",
    region: "Southern Ridge & Coast",
    tagline: "Elevated ridge pavilions & coastal limestone retreats",
    description:
      "A fictional collection of cool highland estates and tranquil southern coastal villas defined by natural stone masonry, deep timber eaves, and unhurried horizon views.",
    image: "/images/properties/coastal-villa.jpg",
    imageAlt: "Pale limestone villa and infinity pool overlooking serene horizon water",
  },
];
