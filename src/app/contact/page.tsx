import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { CONTACT_FAQS } from "@/data/faqs";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata: Metadata = {
  title: "Contact Studio & Frequently Asked Questions",
  description:
    "Connect with the fictional Haven Properties Manila studio, explore private appointment hours, and read frequently asked questions about our Philippine concept portfolio.",
};

export default function ContactPage() {
  return (
    <div>
      {/* =====================================================================
          1. CALM CONCIERGE HEADER
         ===================================================================== */}
      <section className="border-b border-hairline bg-canvas py-14 lg:py-20">
        <Container>
          <span className="eyebrow-rule">Contact Haven</span>
          <h1 className="mt-5 max-w-[18ch] font-serif text-[40px] font-normal leading-[1.06] tracking-[-0.015em] text-ink sm:text-[54px]">
            Private studio &amp; general inquiries.
          </h1>
          <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.7] text-ink-secondary">
            Whether you have a question about a residence, Philippine lease
            standards, or listing your property, our advisory studio welcomes
            your note.
          </p>
        </Container>
      </section>

      {/* =====================================================================
          2. 5/7 SPLIT: STUDIO INFORMATION + DIRECT CONTACT FORM
         ===================================================================== */}
      <section className="border-b border-hairline bg-canvas py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left 5 Cols: Fictional Manila Studio Details */}
            <aside className="space-y-8 lg:col-span-5">
              <div className="divide-y divide-hairline border-y border-hairline">
                <div className="flex items-start gap-4 py-6">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-bronze" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Private Studio (Fictional Location)
                    </p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink">
                      The Courtyard Annex, Veranda Business District
                      <br />
                      Metro Manila, Philippines
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-6">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-bronze" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Appointment Hours
                    </p>
                    <p className="mt-1.5 text-[15px] text-ink">
                      Monday – Saturday, 9:00 AM – 6:00 PM PHT
                    </p>
                    <p className="mt-1 text-[13px] text-ink-secondary">
                      Sunday viewings arranged strictly by prior appointment.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-6">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-bronze" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Demonstration Telephone
                    </p>
                    <p className="mt-1.5 text-[15px] tabular-nums text-ink">
                      +63 (2) 8550 0194
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-6">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-bronze" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Demonstration Email
                    </p>
                    <p className="mt-1.5 break-all text-[15px] text-ink">
                      concierge@havenproperties.example
                    </p>
                  </div>
                </div>
              </div>

              {/* Architectural Callout to Dedicated Viewing Page */}
              <div className="border border-hairline bg-subtle p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                  Looking to Tour a Specific Home?
                </p>
                <p className="mt-2 font-serif text-[24px] leading-snug text-ink">
                  Use our dedicated Private Viewing &amp; Valuation page.
                </p>
                <div className="mt-5">
                  <ButtonLink href="/inquire" variant="editorial">
                    Open Private Inquiry
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
            </aside>

            {/* Right 7 Cols: Validated General Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          3. FREQUENTLY ASKED QUESTIONS (HONED TRAVERTINE)
         ===================================================================== */}
      <section className="bg-subtle py-20 lg:py-28">
        <Container size="narrow">
          <div className="mb-10">
            <span className="eyebrow-rule">Questions &amp; Clarity</span>
            <h2 className="mt-5 font-serif text-[34px] font-normal leading-[1.12] text-ink sm:text-[42px]">
              Frequently Asked Questions
            </h2>
          </div>

          <FaqAccordion items={CONTACT_FAQS} />
        </Container>
      </section>
    </div>
  );
}
