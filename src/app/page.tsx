import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getHeroProperty,
  getAllProperties,
} from "@/lib/properties";
import { ENCLAVES } from "@/data/enclaves";
import { formatPHP, formatSqm } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { PropertyCard } from "@/components/property/PropertyCard";

const advisoryPillars = [
  {
    number: "01",
    title: "Architectural Selection",
    description:
      "Every residence is chosen for spatial proportion, honest materials, and harmony with the Philippine climate—never listed simply to inflate inventory.",
  },
  {
    number: "02",
    title: "Philippine Market Fluency",
    description:
      "Clear reporting across Lot Area, Floor Area, deeded parking, and turnkey lease standards so buyers and relocating principals evaluate every detail with confidence.",
  },
  {
    number: "03",
    title: "Quiet Representation",
    description:
      "Private, vetted viewings and bespoke editorial presentation designed to protect both homeowner discretion and long-term architectural value.",
  },
];

export default function HomePage() {
  const heroProperty = getHeroProperty();
  const allProperties = getAllProperties();

  // Feature spotlight (second distinct flagship residence)
  const featureStoryProperty =
    allProperties.find((p) => p.slug === "solstice-ridge-pavilion") ??
    allProperties[1];

  // Curated 4-residence showcase using 100% unique photography (zero repeats on Homepage)
  const curatedSlugs = [
    "aurelia-sky-penthouse",
    "cove-limestone-villa",
    "linden-garden-house",
    "verbena-sky-loft",
  ];
  const curatedCollection = curatedSlugs
    .map((slug) => allProperties.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div>
      {/* =====================================================================
          1. UNOBSTRUCTED 65/35 EDITORIAL SPLIT HERO
             Zero floating text over photography. Zero portal search bar below.
         ===================================================================== */}
      <section
        aria-label="Featured residence"
        className="border-b border-hairline bg-canvas"
      >
        <div className="grid grid-cols-1 lg:min-h-[calc(100vh-73px)] lg:max-h-[860px] lg:grid-cols-[65%_35%]">
          {/* Left 65%: Full-bleed unobstructed architectural photography */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-subtle lg:aspect-auto lg:h-full">
            <Image
              src={heroProperty.images[0].src}
              alt={heroProperty.images[0].alt}
              fill
              priority
              quality={95}
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover"
            />
          </div>

          {/* Right 35%: Pure uninterrupted Warm Alabaster storytelling panel */}
          <div className="flex flex-col justify-center bg-canvas px-6 py-14 sm:px-10 lg:px-12 xl:px-16">
            <div className="max-w-[38ch]">
              <span className="eyebrow-rule">Featured at Haven Properties</span>

              <h1 className="mt-7 font-serif text-[34px] font-normal leading-[1.12] tracking-[-0.015em] text-ink text-editorial-balance sm:text-[40px] xl:text-[44px]">
                {heroProperty.story.editorialHeadline}
              </h1>

              <p className="mt-5 text-[14px] tabular-nums text-ink-secondary">
                {formatPHP(heroProperty.pricePhp)} ·{" "}
                {formatSqm(heroProperty.specs.floorAreaSqm)} Floor
                {heroProperty.specs.lotAreaSqm
                  ? ` · ${formatSqm(heroProperty.specs.lotAreaSqm)} Lot`
                  : ""}
              </p>

              <div className="mt-8">
                <ButtonLink
                  href={`/properties/${heroProperty.slug}`}
                  variant="editorial"
                >
                  View Residence
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. EDITORIAL FEATURE STORY (ASYMMETRIC 5/7 BAND)
         ===================================================================== */}
      <section className="border-b border-hairline bg-canvas py-20 lg:py-28">
        <Container>
          <FadeIn>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
              <div className="lg:col-span-5">
                <span className="eyebrow-rule">Architectural Note</span>
                <h2 className="mt-6 font-serif text-[32px] font-normal leading-[1.14] text-ink text-editorial-balance sm:text-[38px]">
                  {featureStoryProperty.story.editorialHeadline}
                </h2>
                <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.7] text-ink-secondary">
                  {featureStoryProperty.story.excerpt}
                </p>
                <p className="mt-4 text-[13px] font-medium tabular-nums text-ink">
                  {featureStoryProperty.enclave} ·{" "}
                  {formatPHP(featureStoryProperty.pricePhp)} ·{" "}
                  {formatSqm(featureStoryProperty.specs.floorAreaSqm)} Floor
                </p>
                <div className="mt-7">
                  <ButtonLink
                    href={`/properties/${featureStoryProperty.slug}`}
                    variant="ghost"
                  >
                    Read the Architectural Story
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>

              <div className="lg:col-span-7">
                <Link
                  href={`/properties/${featureStoryProperty.slug}`}
                  className="group relative block aspect-[16/10] w-full overflow-hidden bg-subtle"
                >
                  <Image
                    src={featureStoryProperty.images[0].src}
                    alt={featureStoryProperty.images[0].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </Link>
                <p className="mt-3 text-[12px] text-ink-muted">
                  {featureStoryProperty.images[0].caption}
                </p>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* =====================================================================
          3. SELECTED RESIDENCES GALLERY GRID (PURE LINEN)
         ===================================================================== */}
      <section className="border-b border-hairline bg-surface py-20 lg:py-28">
        <Container>
          <div className="mb-12 flex flex-col gap-5 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow-rule">Curated Portfolio</span>
              <h2 className="mt-4 font-serif text-[32px] font-normal leading-[1.12] text-ink sm:text-[40px]">
                Selected Residences
              </h2>
            </div>
            <ButtonLink href="/properties" variant="ghost">
              View All {allProperties.length} Residences
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2">
            {curatedCollection.map((property) => (
              <PropertyCard key={property.slug} property={property} />
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
          4. DUAL MARKET PATHWAYS: BUY VS. EXECUTIVE RENT (HONED TRAVERTINE)
         ===================================================================== */}
      <section className="border-b border-hairline bg-subtle py-20 lg:py-28">
        <Container>
          <FadeIn>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
              {/* Private Acquisitions */}
              <div className="flex flex-col justify-between border border-hairline bg-surface p-8 sm:p-10 lg:p-12">
                <div>
                  <span className="eyebrow-rule">Private Acquisitions</span>
                  <h2 className="mt-6 font-serif text-[30px] font-normal leading-[1.15] text-ink sm:text-[36px]">
                    Homes of lasting architectural merit.
                  </h2>
                  <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-ink-secondary">
                    Explore modern tropical courtyard residences, private highland
                    pavilions, and corner sky penthouses selected for proportion,
                    natural light, and enduring land value.
                  </p>
                </div>
                <div className="mt-9">
                  <ButtonLink href="/properties?mode=buy" variant="editorial">
                    Explore Residences for Sale
                  </ButtonLink>
                </div>
              </div>

              {/* Executive Leasing */}
              <div className="flex flex-col justify-between border border-hairline bg-surface p-8 sm:p-10 lg:p-12">
                <div>
                  <span className="eyebrow-rule">Executive Leasing</span>
                  <h2 className="mt-6 font-serif text-[30px] font-normal leading-[1.15] text-ink sm:text-[36px]">
                    Turnkey serenity for global principals.
                  </h2>
                  <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-ink-secondary">
                    Curated long-term rentals across premier metropolitan and
                    garden enclaves—prepared with architectural furnishings,
                    transparent lease summaries, and seamless concierge handovers.
                  </p>
                </div>
                <div className="mt-9">
                  <ButtonLink href="/properties?mode=rent" variant="editorial">
                    Explore Executive Rentals
                  </ButtonLink>
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* =====================================================================
          5. THE HAVEN PHILOSOPHY (DEEP ESPRESSO DARK EDITORIAL BAND)
         ===================================================================== */}
      <section
        data-surface="dark"
        className="border-b border-hairline-dark bg-dark py-20 text-ink-dark lg:py-28"
      >
        <Container>
          <FadeIn>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <span className="eyebrow-rule">The Haven Approach</span>
                <h2 className="mt-6 font-serif text-[36px] font-normal leading-[1.1] text-ink-dark text-editorial-balance sm:text-[44px]">
                  Curated without noise.
                </h2>
                <p className="mt-5 max-w-[42ch] text-[15px] leading-[1.7] text-ink-dark-muted">
                  Most real estate platforms prioritize volume. Haven Properties
                  is structured like an editorial studio—pairing architectural
                  storytelling with precise Philippine market clarity.
                </p>
                <div className="mt-9">
                  <ButtonLink href="/about" variant="dark-outline">
                    About Haven Properties
                  </ButtonLink>
                </div>
              </div>

              <div className="divide-y divide-hairline-dark lg:col-span-7">
                {advisoryPillars.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="grid grid-cols-1 gap-3 py-7 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
                  >
                    <p className="font-sans text-[12px] font-semibold tracking-[0.16em] text-bronze-light sm:col-span-2">
                      {pillar.number}
                    </p>
                    <div className="sm:col-span-10">
                      <h3 className="font-serif text-[24px] font-normal text-ink-dark">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 max-w-[54ch] text-[14px] leading-[1.7] text-ink-dark-muted">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* =====================================================================
          6. SIGNATURE FICTIONAL ENCLAVES (WARM ALABASTER)
         ===================================================================== */}
      <section className="border-b border-hairline bg-canvas py-20 lg:py-28">
        <Container>
          <div className="mb-12 max-w-[54ch]">
            <span className="eyebrow-rule">Curated Enclaves</span>
            <h2 className="mt-4 font-serif text-[32px] font-normal leading-[1.12] text-ink sm:text-[40px]">
              Three distinct settings for Philippine living.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            {ENCLAVES.map((enclave, idx) => (
              <Link
                key={enclave.slug}
                href={`/properties?enclave=${encodeURIComponent(enclave.name)}`}
                className={`group flex flex-col ${
                  idx === 1 ? "md:mt-10" : ""
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-subtle">
                  <Image
                    src={enclave.image}
                    alt={enclave.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 border-b border-hairline pb-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                    {enclave.region}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[26px] font-normal text-ink transition-colors group-hover:text-olive">
                    {enclave.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-secondary">
                    {enclave.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
          7. PRIVATE CONSULTATION CTA BAND (HONED TRAVERTINE)
         ===================================================================== */}
      <section className="bg-subtle py-20 lg:py-28">
        <Container size="narrow" className="text-center">
          <FadeIn>
            <span className="eyebrow-rule">Private Advisory</span>
            <h2 className="mt-6 font-serif text-[34px] font-normal leading-[1.12] text-ink text-editorial-balance sm:text-[44px]">
              Begin a discreet conversation about your next residence.
            </h2>
            <p className="mx-auto mt-4 max-w-[52ch] text-[15px] leading-[1.7] text-ink-secondary">
              Whether arranging a private viewing, coordinating an executive
              relocation lease, or discussing how Haven can represent your
              home, our studio responds with clarity and care.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ButtonLink href="/inquire" variant="primary" size="lg">
                Schedule a Viewing
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="/inquire?intent=sell"
                variant="editorial"
                size="lg"
              >
                List a Property With Haven
              </ButtonLink>
            </div>
          </FadeIn>
        </Container>
      </section>
    </div>
  );
}
