import { PROPERTIES } from "@/data/properties";
import type {
  Property,
  PropertyCategory,
  PropertyFilters,
  TransactionMode,
} from "@/types/property";

export const CATEGORY_LABELS: Record<PropertyCategory, string> = {
  residence: "House & Lot Residence",
  penthouse: "Penthouse & Sky Loft",
  villa: "Private Villa",
};

export interface PriceRangeOption {
  value: string;
  label: string;
  min?: number;
  max?: number;
}

export const BUY_PRICE_RANGES: PriceRangeOption[] = [
  { value: "all", label: "Any Purchase Price" },
  { value: "under-55m", label: "Under ₱55M", max: 55000000 },
  { value: "55m-80m", label: "₱55M – ₱80M", min: 55000000, max: 80000000 },
  { value: "over-80m", label: "₱80M and Above", min: 80000000 },
];

export const RENT_PRICE_RANGES: PriceRangeOption[] = [
  { value: "all", label: "Any Monthly Rate" },
  { value: "under-150k", label: "Under ₱150,000 / mo", max: 150000 },
  {
    value: "150k-200k",
    label: "₱150,000 – ₱200,000 / mo",
    min: 150000,
    max: 200000,
  },
  { value: "over-200k", label: "₱200,000+ / mo", min: 200000 },
];

export function getPriceRangesForMode(
  mode?: "all" | TransactionMode
): PriceRangeOption[] {
  if (mode === "rent") return RENT_PRICE_RANGES;
  if (mode === "buy") return BUY_PRICE_RANGES;
  return [{ value: "all", label: "Price (Pick Buy/Rent)" }];
}

/**
 * Repository helpers — clean seam for future Supabase/PostgreSQL drop-in.
 */
export function getAllProperties(): Property[] {
  return PROPERTIES;
}

export function getHeroProperty(): Property {
  return PROPERTIES.find((p) => p.heroSpotlight) ?? PROPERTIES[0];
}

export function getFeaturedProperties(limit = 4): Property[] {
  return PROPERTIES.filter((p) => p.featured).slice(0, limit);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

export function getPropertiesBySlugs(slugs: string[]): Property[] {
  const set = new Set(slugs);
  return PROPERTIES.filter((p) => set.has(p.slug));
}

export function getRelatedProperties(
  current: Property,
  limit = 3
): Property[] {
  const sameMode = PROPERTIES.filter(
    (p) => p.slug !== current.slug && p.mode === current.mode
  );
  if (sameMode.length >= limit) return sameMode.slice(0, limit);
  const others = PROPERTIES.filter(
    (p) => p.slug !== current.slug && p.mode !== current.mode
  );
  return [...sameMode, ...others].slice(0, limit);
}

export function filterAndSortProperties(
  properties: Property[],
  filters: PropertyFilters
): Property[] {
  const mode = filters.mode ?? "all";
  const category = filters.category ?? "all";
  const minBeds = filters.minBeds ?? 0;
  const enclave = filters.enclave?.trim().toLowerCase() ?? "";
  const query = filters.query?.trim().toLowerCase() ?? "";
  const priceRange = filters.priceRange ?? "all";
  const sort = filters.sort ?? "featured";

  const activeRangeList =
    mode === "buy"
      ? BUY_PRICE_RANGES
      : mode === "rent"
      ? RENT_PRICE_RANGES
      : [];
  const selectedRange = activeRangeList.find((r) => r.value === priceRange);

  const filtered = properties.filter((property) => {
    if (mode !== "all" && property.mode !== mode) return false;
    if (category !== "all" && property.category !== category) return false;
    if (minBeds > 0 && property.specs.bedrooms < minBeds) return false;

    if (enclave && property.enclave.toLowerCase() !== enclave) {
      return false;
    }

    if (selectedRange) {
      if (
        selectedRange.min !== undefined &&
        property.pricePhp < selectedRange.min
      ) {
        return false;
      }
      if (
        selectedRange.max !== undefined &&
        property.pricePhp > selectedRange.max
      ) {
        return false;
      }
    }

    if (query) {
      const searchable = [
        property.title,
        property.enclave,
        property.region,
        property.story.editorialHeadline,
        property.story.excerpt,
        CATEGORY_LABELS[property.category],
        ...property.amenities,
      ]
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(query)) return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return a.pricePhp - b.pricePhp;
      case "price-desc":
        return b.pricePhp - a.pricePhp;
      case "area-desc":
        return b.specs.floorAreaSqm - a.specs.floorAreaSqm;
      case "featured":
      default:
        if (a.heroSpotlight && !b.heroSpotlight) return -1;
        if (!a.heroSpotlight && b.heroSpotlight) return 1;
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
    }
  });
}
