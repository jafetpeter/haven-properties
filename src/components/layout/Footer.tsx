import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer
      data-surface="dark"
      className="mt-auto border-t border-hairline-dark bg-dark text-ink-dark"
    >
      <Container className="py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <p className="font-sans text-[14px] font-semibold uppercase tracking-[0.18em] text-ink-dark">
              Haven Properties
            </p>
            <p className="mt-5 max-w-[42ch] font-serif text-[24px] leading-[1.3] text-ink-dark">
              Curated architectural residences and executive leases shaped for
              quiet living across the Philippines.
            </p>
            <p className="mt-6 text-[13px] leading-relaxed text-ink-dark-muted">
              Private Studio (Concept Location): The Courtyard Annex, Veranda
              Business District, Metro Manila · Mon–Sat, 9:00 AM – 6:00 PM PHT
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-12">
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze-light">
                Portfolio
              </h2>
              <ul className="mt-5 space-y-3 text-[14px] text-ink-dark-muted">
                <li>
                  <Link
                    href="/properties?mode=buy"
                    className="transition-colors hover:text-ink-dark"
                  >
                    Residences for Sale
                  </Link>
                </li>
                <li>
                  <Link
                    href="/properties?mode=rent"
                    className="transition-colors hover:text-ink-dark"
                  >
                    Executive Rentals
                  </Link>
                </li>
                <li>
                  <Link
                    href="/properties"
                    className="transition-colors hover:text-ink-dark"
                  >
                    All Residences
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze-light">
                Advisory
              </h2>
              <ul className="mt-5 space-y-3 text-[14px] text-ink-dark-muted">
                <li>
                  <Link
                    href="/about"
                    className="transition-colors hover:text-ink-dark"
                  >
                    Our Philosophy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/inquire?intent=sell"
                    className="transition-colors hover:text-ink-dark"
                  >
                    List With Haven
                  </Link>
                </li>
                <li>
                  <Link
                    href="/inquire"
                    className="transition-colors hover:text-ink-dark"
                  >
                    Schedule a Viewing
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze-light">
                Studio
              </h2>
              <ul className="mt-5 space-y-3 text-[14px] text-ink-dark-muted">
                <li>
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-ink-dark"
                  >
                    Contact & FAQ
                  </Link>
                </li>
                <li className="break-all sm:break-words">
                  concierge@havenproperties.example
                </li>
                <li className="tabular-nums">+63 (2) 8550 0194</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Hairline & Concept Disclosure */}
        <div className="mt-16 flex flex-col gap-4 border-t border-hairline-dark pt-8 text-[12px] text-ink-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Haven Properties. All residences,
            enclaves, and advisory figures shown are fictional concept data for
            product design &amp; engineering demonstration.
          </p>
          <p className="whitespace-nowrap uppercase tracking-[0.14em] text-bronze-light">
            Concept Showcase · PH
          </p>
        </div>
      </Container>
    </footer>
  );
}
