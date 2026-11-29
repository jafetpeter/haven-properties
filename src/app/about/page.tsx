import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Haven Properties — Philosophy & Representation",
  description:
    "Discover the quiet-luxury architectural philosophy behind Haven Properties, a fictional Philippine boutique brokerage and executive rental advisory.",
};

const pillars = [
  {
    number: "01",
    title: "Architectural Selection",
    copy: "We curate residences defined by natural light, spatial clarity, and climate-responsive Philippine modernism—choosing depth and craft over portal volume.",
  },
  {
    number: "02",
    title: "Market Transparency",
    copy: "Every dossier reports Lot Area, Floor Area, deeded parking, furnishing standards, and indicative Philippine Peso cost breakdowns without clutter or ambiguity.",
  },
  {
    number: "03",
    title: "Discreet Advisory",
    copy: "From private twilight viewings to confidential seller consultations, every conversation moves at an unhurried pace tailored to discerning clients.",
  },
];

const representationStandards = [
  "Editorial architectural photography calibrated to natural daylight and dusk warmth.",
  "Two-chapter written storytelling highlighting spatial craft, materials, and enclave rhythm.",
  "Vetted private in-person and live virtual tours coordinated around homeowner privacy.",
  "Balanced positioning for both private Philippine acquisitions and long-term executive leases.",
];

const fictionalAdvisors = [
  {
    name: "Camille Soriano",
    role: "Principal Residential Advisory",
    focus: "Landed Garden Enclaves · South Metro",
    note: "Fictional studio role representing courtyard residences and family acquisitions.",
  },
  {
    name: "Lorenzo Delgado",
    role: "Director of Private Estates",
    focus: "Highland Pavilions & Coastal Villas",
    note: "Fictional studio role focused on architectural leisure estates and land parcels.",
  },
  {
    name: "Beatrice Navarro",
    role: "Urban & Executive Leasing Lead",
    focus: "Skyline Penthouses & Relocation",
    note: "Fictional studio role coordinating turnkey corporate and diplomatic leases.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* =====================================================================
          1. ASYMMETRIC MAGAZINE OPENING (7/5)
         ===================================================================== */}
      <section className="border-b border-hairline bg-canvas py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-14">
            <div className="lg:col-span-7">
              <span className="eyebrow-rule">About Haven Properties</span>
              <h1 className="mt-6 font-serif text-[40px] font-normal leading-[1.06] tracking-[-0.015em] text-ink text-editorial-balance sm:text-[54px]">
                Built around architecture, not volume.
              </h1>
              <div className="mt-7 max-w-[60ch] space-y-4 text-[16px] leading-[1.75] text-ink-secondary">
                <p>
                  Haven Properties is a fictional Philippine residential
                  brokerage and executive rental studio conceived as an
                  antidote to noisy, banner-heavy property portals.
                </p>
                <p>
                  We believe finding—or representing—an extraordinary home
                  should feel closer to stepping into an architectural gallery:
                  calm pacing, unobstructed photography, clear Philippine metric
                  and peso data, and thoughtful human guidance.
                </p>
              </div>
              <div className="mt-9 flex flex-wrap gap-4">
                <ButtonLink href="/properties" variant="editorial">
                  Explore Curated Portfolio
                </ButtonLink>
                <ButtonLink href="/inquire" variant="ghost">
                  Arrange a Private Consultation
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-subtle lg:aspect-[4/5]">
                <Image
                  src="/images/properties/narra-courtyard-hero.jpg"
                  alt="Double-height modern tropical Philippine residence living room opening to lush palms"
                  fill
                  priority
                  quality={92}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-[12px] text-ink-muted">
                Architectural Photography (Alef Morais / Unsplash) · Modern
                Tropical Direction
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          2. EDITORIAL MANIFESTO PULL QUOTE (HONED TRAVERTINE)
         ===================================================================== */}
      <section className="border-b border-hairline bg-subtle py-16 lg:py-24">
        <Container size="narrow" className="text-center">
          <FadeIn>
            <blockquote>
              <p className="font-serif text-[28px] italic leading-[1.35] text-ink sm:text-[36px]">
                “A residence is never simply square meters and a price tag—it is
                how morning light crosses stone, how air moves through timber, and
                how quietly a space holds daily life.”
              </p>
              <footer className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
                Haven Properties Editorial Charter · Concept Showcase
              </footer>
            </blockquote>
          </FadeIn>
        </Container>
      </section>

      {/* =====================================================================
          3. THREE PILLARS OF REPRESENTATION (WARM ALABASTER)
         ===================================================================== */}
      <section className="border-b border-hairline bg-canvas py-20 lg:py-28">
        <Container>
          <div className="mb-12 max-w-[54ch]">
            <span className="eyebrow-rule">Our Practice</span>
            <h2 className="mt-5 font-serif text-[34px] font-normal leading-[1.12] text-ink sm:text-[42px]">
              Three standards behind every residence we present.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 border-t border-hairline pt-10 md:grid-cols-3 lg:gap-12">
            {pillars.map((pillar) => (
              <div key={pillar.number}>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-bronze">
                  {pillar.number}
                </p>
                <h3 className="mt-3 font-serif text-[26px] font-normal text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-ink-secondary">
                  {pillar.copy}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
          4. LIST WITH HAVEN (DEEP ESPRESSO DARK EDITORIAL BAND)
         ===================================================================== */}
      <section
        data-surface="dark"
        className="border-b border-hairline-dark bg-dark py-20 text-ink-dark lg:py-28"
      >
        <Container>
          <FadeIn>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
              <div className="lg:col-span-6">
                <span className="eyebrow-rule">List With Haven</span>
                <h2 className="mt-6 font-serif text-[36px] font-normal leading-[1.1] text-ink-dark text-editorial-balance sm:text-[44px]">
                  Representation worthy of the architecture you built.
                </h2>
                <p className="mt-5 max-w-[50ch] text-[15px] leading-[1.7] text-ink-dark-muted">
                  Homeowners and boutique developers partner with Haven when
                  presentation matters. We replace generic listing templates
                  with bespoke visual storytelling and disciplined private
                  outreach.
                </p>

                <ul className="mt-7 space-y-3 border-t border-hairline-dark pt-7 text-[14px] text-ink-dark-muted">
                  {representationStandards.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-bronze-light"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9">
                  <ButtonLink
                    href="/inquire?intent=sell"
                    variant="dark-solid"
                    size="lg"
                  >
                    Request a Private Valuation
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline-dark">
                  <Image
                    src="/images/properties/twilight-pavilion.jpg"
                    alt="Evening architectural residence illuminated over a calm reflecting court"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-[12px] text-ink-dark-muted">
                  Concept Visual · Editorial twilight presentation standard
                </p>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* =====================================================================
          5. FICTIONAL ADVISORY STUDIO OVERVIEW (WARM ALABASTER)
         ===================================================================== */}
      <section className="bg-canvas py-20 lg:py-28">
        <Container>
          <div className="mb-12 flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow-rule">Illustrative Advisory Desk</span>
              <h2 className="mt-4 font-serif text-[32px] font-normal text-ink sm:text-[40px]">
                Studio Leadership Roles
              </h2>
            </div>
            <p className="max-w-[40ch] text-[13px] text-ink-muted">
              Illustrative fictional roles created for concept demonstration—no
              real-world agents or fabricated testimonials.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {fictionalAdvisors.map((advisor) => (
              <div
                key={advisor.name}
                className="border border-hairline bg-surface p-7"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                  {advisor.focus}
                </p>
                <h3 className="mt-3 font-serif text-[26px] font-normal text-ink">
                  {advisor.name}
                </h3>
                <p className="mt-1 text-[14px] font-medium text-ink-secondary">
                  {advisor.role}
                </p>
                <p className="mt-4 border-t border-hairline pt-4 text-[13px] leading-relaxed text-ink-muted">
                  {advisor.note}
                </p>
              </div>
            ))}
          </div>

          {/* Discreet Photography Acknowledgments */}
          <div className="mt-16 border-t border-hairline pt-8 text-[12px] leading-relaxed text-ink-muted">
            <p className="font-semibold uppercase tracking-[0.14em] text-ink-secondary">
              Photography &amp; Visual Credits
            </p>
            <p className="mt-2 max-w-[85ch]">
              Haven Properties uses clearly labeled architectural concept
              visuals alongside royalty-free architectural photography licensed
              under the Unsplash License, with appreciation to photographers
              Prydumano Design, Alef Morais, Clay Banks, Le Quan, Jared Rice,
              Mohammad Najjar, Avi Werde, Alina Tramontana, and WE DO Interior
              Design &amp; Fit Out.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
