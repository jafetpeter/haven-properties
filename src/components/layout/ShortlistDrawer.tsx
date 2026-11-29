"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { X, Trash2, ArrowRight, Bookmark } from "lucide-react";
import { useShortlist } from "@/context/ShortlistContext";
import { getPropertiesBySlugs } from "@/lib/properties";
import { formatPHP, formatMonthlyPHP, formatSqm } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";

const DRAWER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ShortlistDrawer() {
  const { savedSlugs, drawerOpen, closeDrawer, removeSaved, clearSaved } =
    useShortlist();

  const savedProperties = getPropertiesBySlugs(savedSlugs);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {drawerOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved residences shortlist"
        >
          {/* Backdrop scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-dark/45"
            aria-hidden="true"
          />

          {/* Slide-over Warm Alabaster Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: DRAWER_EASE }}
            className="relative z-10 flex h-full w-full max-w-[440px] flex-col border-l border-hairline bg-canvas"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-hairline bg-surface px-6 py-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                  Curated Shortlist
                </p>
                <h2 className="mt-1 font-serif text-[26px] font-normal leading-tight text-ink">
                  Saved Residences{" "}
                  <span className="tabular-nums text-ink-muted">
                    ({savedProperties.length})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close shortlist drawer"
                className="inline-flex h-11 w-11 items-center justify-center text-ink-secondary transition-colors hover:text-ink cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {/* Saved Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {savedProperties.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-12 w-12 items-center justify-center border border-hairline bg-surface text-ink-muted">
                    <Bookmark className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-serif text-[24px] text-ink">
                    Your shortlist is empty.
                  </p>
                  <p className="mt-2 max-w-[32ch] text-[14px] text-ink-secondary">
                    Save residences as you browse to compare specifications or
                    request a coordinated private viewing.
                  </p>
                  <div className="mt-6">
                    <ButtonLink
                      href="/properties"
                      variant="editorial"
                      onClick={closeDrawer}
                    >
                      Explore Residences
                    </ButtonLink>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-hairline">
                  {savedProperties.map((property) => (
                    <li
                      key={property.slug}
                      className="flex gap-4 py-5 first:pt-0 last:pb-0"
                    >
                      <Link
                        href={`/properties/${property.slug}`}
                        onClick={closeDrawer}
                        className="relative h-20 w-24 shrink-0 overflow-hidden bg-subtle"
                      >
                        <Image
                          src={property.images[0].src}
                          alt={property.images[0].alt}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-bronze">
                            {property.enclave} ·{" "}
                            {property.mode === "buy" ? "For Sale" : "Lease"}
                          </p>
                          <Link
                            href={`/properties/${property.slug}`}
                            onClick={closeDrawer}
                            className="mt-0.5 block truncate font-serif text-[20px] leading-snug text-ink transition-colors hover:text-olive"
                          >
                            {property.title}
                          </Link>
                        </div>
                        <div className="mt-1 flex items-center justify-between text-[13px]">
                          <span className="font-medium tabular-nums text-ink">
                            {property.mode === "buy"
                              ? formatPHP(property.pricePhp)
                              : formatMonthlyPHP(property.pricePhp)}
                          </span>
                          <span className="tabular-nums text-ink-muted">
                            {formatSqm(property.specs.floorAreaSqm)}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeSaved(property.slug)}
                        aria-label={`Remove ${property.title} from shortlist`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center self-start text-ink-muted transition-colors hover:text-status-error cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Actions */}
            {savedProperties.length > 0 ? (
              <div className="space-y-3 border-t border-hairline bg-surface px-6 py-5">
                <ButtonLink
                  href="/inquire?source=shortlist"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={closeDrawer}
                >
                  Inquire About Saved Homes
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </ButtonLink>
                <button
                  type="button"
                  onClick={clearSaved}
                  className="w-full py-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink cursor-pointer"
                >
                  Clear Shortlist
                </button>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
