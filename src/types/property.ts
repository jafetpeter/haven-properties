export type TransactionMode = "buy" | "rent";

export type PropertyCategory = "residence" | "penthouse" | "villa";

export type FurnishingStatus =
  | "Unfurnished"
  | "Semi-Furnished"
  | "Fully Furnished (Curated)";

export type PropertySortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "area-desc";

export interface PropertyImage {
  src: string;
  alt: string;
  caption: string;
}

export interface PropertySpecs {
  bedrooms: number;
  bathrooms: number;
  floorAreaSqm: number;
  lotAreaSqm?: number;
  parkingSlots: number;
  yearCompleted: number;
  furnishing: FurnishingStatus;
  minimumLeaseMonths?: number;
}

export interface PropertyStory {
  editorialHeadline: string;
  excerpt: string;
  theSpace: string[];
  theSetting: string[];
  pullQuote: string;
}

export interface PropertyAdvisor {
  name: string;
  role: string;
  email: string;
  phone: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  mode: TransactionMode;
  category: PropertyCategory;
  enclave: string;
  region: string;
  pricePhp: number;
  featured: boolean;
  heroSpotlight?: boolean;
  specs: PropertySpecs;
  story: PropertyStory;
  amenities: string[];
  images: PropertyImage[];
  advisor: PropertyAdvisor;
}

export interface PropertyFilters {
  mode?: "all" | TransactionMode;
  category?: "all" | PropertyCategory;
  priceRange?: string;
  minBeds?: number;
  enclave?: string;
  query?: string;
  sort?: PropertySortOption;
}

export interface Enclave {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
