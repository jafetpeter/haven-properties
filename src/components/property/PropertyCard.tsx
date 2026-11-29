"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import type { Property } from "@/types/property";
import { useShortlist } from "@/context/ShortlistContext";
import { CATEGORY_LABELS } from "@/lib/properties";
import { formatPHP, formatMonthlyPHP, formatSqm } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";

interface PropertyCardProps {
  property: Property;
  priority?: boolean;
}

/**
 * Architectural Property Card:
 * Sharp 0px 4:3 photography, zero box-shadow bloat, subtle bottom hairline,
 * and tabular Philippine pricing / Lot & Floor Area specifications.
 */
export function PropertyCard({ property, priority = false }: PropertyCardProps) {
  const { isSaved, toggleSave } = useShortlist();
  const saved = isSaved(property.slug);

  const primaryImage = property.images[0];

  return (
    <article className="group flex flex-col border-b border-hairline pb-6">
      {/* Unobstructed Sharp 4:3 Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-subtle">
        <Link
          href={`/properties/${property.slug}`}
          className="block h-full w-full"
          aria-label={`View ${property.title} in ${property.enclave}`}
        >
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top-left matte status tag */}
        <div className="pointer-events-none absolute top-3.5 left-3.5">
          <Badge tone={property.mode === "buy" ? "sale" : "lease"}>
            {property.mode === "buy" ? "For Sale" : "Executive Lease"}
          </Badge>
        </div>

        {/* Top-right Save Bookmark Toggle */}
        <button
          type="button"
          onClick={() => toggleSave(property.slug)}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${property.title} from shortlist`
              : `Save ${property.title} to shortlist`
          }
          className={`absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center border transition-colors duration-150 cursor-pointer ${
            saved
              ? "border-ink bg-ink text-surface"
              : "border-hairline bg-surface/95 text-ink hover:border-ink hover:bg-surface"
          }`}
        >
          <Bookmark
            className="h-4 w-4"
            strokeWidth={1.5}
            fill={saved ? "currentColor" : "none"}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Hairline-Anchored Typographic Hierarchy */}
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
          {property.enclave} · {property.region}
        </p>

        <h3 className="mt-1.5 font-serif text-[24px] font-normal leading-[1.2] text-ink transition-colors duration-150 group-hover:text-olive">
          <Link href={`/properties/${property.slug}`}>{property.title}</Link>
        </h3>

        <div className="mt-3 flex items-baseline justify-between gap-3">
          <p className="text-[18px] font-medium tabular-nums tracking-[-0.01em] text-ink">
            {property.mode === "buy"
              ? formatPHP(property.pricePhp)
              : formatMonthlyPHP(property.pricePhp)}
          </p>
          <p className="text-[12px] text-ink-muted">
            {CATEGORY_LABELS[property.category]}
          </p>
        </div>

        <p className="mt-2 text-[13px] tabular-nums text-ink-secondary">
          {property.specs.bedrooms} Beds · {property.specs.bathrooms} Baths ·{" "}
          {formatSqm(property.specs.floorAreaSqm)} Floor
          {property.specs.lotAreaSqm
            ? ` · ${formatSqm(property.specs.lotAreaSqm)} Lot`
            : ` · ${property.specs.parkingSlots} Parking`}
        </p>
      </div>
    </article>
  );
}
