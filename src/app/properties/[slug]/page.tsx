import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Mail, Phone } from "lucide-react";
import {
  CATEGORY_LABELS,
  getAllProperties,
  getPropertyBySlug,
  getRelatedProperties,
} from "@/lib/properties";
import {
  formatMonthlyPHP,
  formatPHP,
  formatPricePerSqm,
  formatSqm,
} from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { PropertyDetailActions } from "@/components/property/PropertyDetailActions";
import { CostEstimator } from "@/components/property/CostEstimator";
import { PropertyCard } from "@/components/property/PropertyCard";
import { ViewingRequestForm } from "@/components/forms/ViewingRequestForm";

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProperties().map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return { title: "Residence Not Found" };
  }

  return {
    title: `${property.title} — ${property.enclave}`,
    description: property.story.excerpt,
    openGraph: {
      title: `${property.title} | Haven Properties`,
      description: property.story.excerpt,
      images: [
        {
          url: property.images[0].src,
          alt: property.images[0].alt,
        },
      ],
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const related = getRelatedProperties(property, 3);
  const priceDisplay =
    property.mode === "buy"
      ? formatPHP(property.pricePhp)
      : formatMonthlyPHP(property.pricePhp);

  const specRows: { label: string; value: string }[] = [
    { label: "Bedrooms", value: String(property.specs.bedrooms) },
    { label: "Bathrooms", value: String(property.specs.bathrooms) },
    { label: "Floor Area", value: formatSqm(property.specs.floorAreaSqm) },
    ...(property.specs.lotAreaSqm
      ? [{ label: "Lot Area", value: formatSqm(property.specs.lotAreaSqm) }]
      : []),
    {
      label: "Parking",
      value: `${property.specs.parkingSlots} ${
        property.specs.parkingSlots === 1 ? "Slot" : "Slots"
      }`,
    },
    { label: "Furnishing", value: property.specs.furnishing },
    { label: "Completed", value: String(property.specs.yearCompleted) },
    ...(property.specs.minimumLeaseMonths
      ? [
          {
            label: "Min. Lease",
            value: `${property.specs.minimumLeaseMonths} Months`,
          },
        ]
      : []),
  ];

  // Structured JSON-LD demonstrating real estate SEO architecture
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: property.title,
    description: property.story.excerpt,
    floorSize: {
      "@type": "QuantitativeValue",
      value: property.specs.floorAreaSqm,
      unitCode: "MTK",
    },
    numberOfRooms: property.specs.bedrooms,
    offers: {
      "@type": "Offer",
      price: property.pricePhp,
      priceCurrency: "PHP",
    },
  };

  return (
    <div className="pb-20 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* =====================================================================
          1. BREADCRUMB & ARCHITECTURAL HEADER
         ===================================================================== */}
      <section className="border-b border-hairline bg-canvas pt-8 pb-10 lg:pt-10 lg:pb-12">
        <Container>
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted"
          >
            <Link
              href="/properties"
              className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Residences</span>
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/properties?mode=${property.mode}`}
              className="transition-colors hover:text-ink"
            >
              {property.mode === "buy" ? "For Sale" : "Executive Lease"}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">{property.title}</span>
          </nav>

          {/* Header Grid */}
          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone={property.mode === "buy" ? "sale" : "lease"}>
                  {property.mode === "buy" ? "For Sale" : "Executive Lease"}
                </Badge>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                  {property.enclave} · {property.region} ·{" "}
                  {CATEGORY_LABELS[property.category]}
                </span>
              </div>

              <h1 className="mt-4 font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.015em] text-ink text-editorial-balance sm:text-[48px]">
                {property.title}
              </h1>

              <p className="mt-3 max-w-[60ch] font-serif text-[20px] italic text-ink-secondary sm:text-[22px]">
                {property.story.editorialHeadline}
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
              <div className="lg:text-right">
                <p className="text-[28px] font-medium tabular-nums tracking-[-0.01em] text-ink sm:text-[32px]">
                  {priceDisplay}
                </p>
                {property.mode === "buy" ? (
                  <p className="mt-0.5 text-[13px] tabular-nums text-ink-muted">
                    Indicative{" "}
                    {formatPricePerSqm(
                      property.pricePhp,
                      property.specs.floorAreaSqm
                    )}{" "}
                    floor area
                  </p>
                ) : (
                  <p className="mt-0.5 text-[13px] text-ink-muted">
                    {property.specs.furnishing} · Minimum{" "}
                    {property.specs.minimumLeaseMonths ?? 12}-month lease
                  </p>
                )}
              </div>

              <PropertyDetailActions
                slug={property.slug}
                title={property.title}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          2. EDITORIAL 7/5 BENTO GALLERY & FULLSCREEN LIGHTBOX
         ===================================================================== */}
      <section aria-label="Residence photography" className="bg-canvas pt-6 lg:pt-8">
        <Container>
          <PropertyGallery
            images={property.images}
            propertyTitle={property.title}
          />
        </Container>
      </section>

      {/* =====================================================================
          3. MAIN 8/4 EDITORIAL CONTENT & STICKY VIEWING SIDEBAR
         ===================================================================== */}
      <section className="bg-canvas py-14 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* LEFT 8 COLS: Specs, Two-Chapter Story, Amenities, Cost Estimator */}
            <div className="space-y-14 lg:col-span-8">
              {/* Architectural Specification Matrix */}
              <div className="border-y border-hairline bg-subtle/65 px-6 py-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                  Key Specifications
                </p>
                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 md:grid-cols-4">
                  {specRows.map((row) => (
                    <div key={row.label}>
                      <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                        {row.label}
                      </dt>
                      <dd className="mt-1 text-[16px] font-medium tabular-nums text-ink">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Chapter 1: The Space */}
              <article className="space-y-5">
                <span className="eyebrow-rule">Chapter I · The Space</span>
                <h2 className="font-serif text-[30px] font-normal leading-[1.15] text-ink sm:text-[34px]">
                  Proportion, light, and material restraint.
                </h2>
                <div className="max-w-[65ch] space-y-4 text-[16px] leading-[1.75] text-ink-secondary">
                  {property.story.theSpace.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </article>

              {/* Editorial Pull Quote */}
              <blockquote className="border-y border-hairline py-8">
                <p className="max-w-[44ch] font-serif text-[26px] italic leading-[1.32] text-ink sm:text-[30px]">
                  “{property.story.pullQuote}”
                </p>
              </blockquote>

              {/* Chapter 2: The Setting */}
              <article className="space-y-5">
                <span className="eyebrow-rule">Chapter II · The Setting</span>
                <h2 className="font-serif text-[30px] font-normal leading-[1.15] text-ink sm:text-[34px]">
                  Life within {property.enclave}.
                </h2>
                <div className="max-w-[65ch] space-y-4 text-[16px] leading-[1.75] text-ink-secondary">
                  {property.story.theSetting.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
                <p className="pt-2 text-[12px] text-ink-muted">
                  Concept Showcase Note: {property.title} and {property.enclave}{" "}
                  are purely fictional Philippine real estate concepts designed
                  to demonstrate architectural presentation and UX clarity.
                </p>
              </article>

              {/* Curated Amenities Checklist */}
              <div className="border-t border-hairline pt-12">
                <span className="eyebrow-rule">Features &amp; Provisions</span>
                <h2 className="mt-4 font-serif text-[28px] font-normal text-ink sm:text-[32px]">
                  Curated Amenities
                </h2>
                <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-start gap-3 text-[15px] text-ink-secondary"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-olive"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive PHP Mortgage / Executive Lease Estimator */}
              <CostEstimator
                mode={property.mode}
                pricePhp={property.pricePhp}
                minimumLeaseMonths={property.specs.minimumLeaseMonths}
              />
            </div>

            {/* RIGHT 4 COLS: Sticky Private Viewing Form & Fictional Advisor */}
            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-[104px]">
                <ViewingRequestForm
                  propertyTitle={property.title}
                  propertyMode={property.mode}
                />

                {/* Fictional Haven Advisor Card */}
                <div className="border border-hairline bg-subtle/70 p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                    Dedicated Studio Contact
                  </p>
                  <p className="mt-2 font-serif text-[22px] text-ink">
                    {property.advisor.name}
                  </p>
                  <p className="text-[13px] text-ink-secondary">
                    {property.advisor.role}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-hairline pt-4 text-[13px] text-ink-secondary">
                    <p className="flex items-center gap-2.5">
                      <Phone className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                      <span className="tabular-nums">{property.advisor.phone}</span>
                    </p>
                    <p className="flex items-center gap-2.5 break-all">
                      <Mail className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                      <span>{property.advisor.email}</span>
                    </p>
                  </div>

                  <Link
                    href={`/inquire?property=${property.slug}&intent=${
                      property.mode === "rent" ? "rent" : "viewing"
                    }`}
                    className="mt-5 inline-flex items-center gap-2 border-b border-ink pb-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-bronze hover:text-bronze"
                  >
                    <span>Open Full Concierge Inquiry</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          4. SIMILAR RESIDENCES BAND (HONED TRAVERTINE)
         ===================================================================== */}
      <section className="border-t border-hairline bg-subtle py-16 lg:py-24">
        <Container>
          <div className="mb-10 flex flex-col gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow-rule">Continue Exploring</span>
              <h2 className="mt-4 font-serif text-[30px] font-normal text-ink sm:text-[36px]">
                Similar Residences
              </h2>
            </div>
            <Link
              href={`/properties?mode=${property.mode}`}
              className="inline-flex items-center gap-2 border-b border-ink pb-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-bronze hover:text-bronze"
            >
              <span>View All {property.mode === "buy" ? "For Sale" : "Rentals"}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <PropertyCard key={item.slug} property={item} />
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
          5. MOBILE STICKY CONVERSION BAR
         ===================================================================== */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between border-t border-hairline bg-surface px-5 py-3 lg:hidden">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
            {property.mode === "buy" ? "Asking Price" : "Monthly Lease"}
          </p>
          <p className="text-[16px] font-medium tabular-nums text-ink">
            {priceDisplay}
          </p>
        </div>
        <a
          href="#viewing-form"
          className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-olive px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-surface transition-colors hover:bg-olive-hover"
        >
          Request Viewing
        </a>
      </div>
    </div>
  );
}
