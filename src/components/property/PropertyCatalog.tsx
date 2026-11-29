"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import type {
  Property,
  PropertyCategory,
  PropertySortOption,
  TransactionMode,
} from "@/types/property";
import {
  CATEGORY_LABELS,
  filterAndSortProperties,
  getPriceRangesForMode,
} from "@/lib/properties";
import { Container } from "@/components/ui/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { PropertyCard } from "@/components/property/PropertyCard";

interface PropertyCatalogProps {
  properties: Property[];
}

const VALID_MODES = new Set(["all", "buy", "rent"]);
const VALID_CATEGORIES = new Set(["all", "residence", "penthouse", "villa"]);
const VALID_SORTS = new Set([
  "featured",
  "price-asc",
  "price-desc",
  "area-desc",
]);

const DRAWER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PropertyCatalog({ properties }: PropertyCatalogProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Derive initial & synced filter state directly from URL parameters
  const rawMode = searchParams.get("mode") ?? "all";
  const mode: "all" | TransactionMode = VALID_MODES.has(rawMode)
    ? (rawMode as "all" | TransactionMode)
    : "all";

  const rawCategory = searchParams.get("type") ?? "all";
  const category: "all" | PropertyCategory = VALID_CATEGORIES.has(rawCategory)
    ? (rawCategory as "all" | PropertyCategory)
    : "all";

  const priceRange = searchParams.get("price") ?? "all";
  const minBeds = Number(searchParams.get("beds") ?? "0") || 0;
  const enclave = searchParams.get("enclave") ?? "";
  const urlQuery = searchParams.get("q") ?? "";

  const rawSort = searchParams.get("sort") ?? "featured";
  const sort: PropertySortOption = VALID_SORTS.has(rawSort)
    ? (rawSort as PropertySortOption)
    : "featured";

  const [queryInput, setQueryInput] = useState(urlQuery);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync local search input when URL changes externally (e.g., from Header Search overlay)
  useEffect(() => {
    setQueryInput(urlQuery);
  }, [urlQuery]);

  // Lock body scroll when mobile filter drawer is open
  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileFiltersOpen]);

  const updateUrlParams = useCallback(
    (updates: Record<string, string | null>) => {
      const next = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (!value || value === "all" || value === "0" || value === "featured") {
          next.delete(key);
        } else {
          next.set(key, value);
        }
      });
      const qs = next.toString();
      router.replace(qs ? `/properties?${qs}` : "/properties", {
        scroll: false,
      });
    },
    [router, searchParams]
  );

  // Keep keyword search snappy & URL-synced with subtle debounce
  useEffect(() => {
    if (queryInput === urlQuery) return;
    const timer = window.setTimeout(() => {
      updateUrlParams({ q: queryInput.trim() || null });
    }, 220);
    return () => window.clearTimeout(timer);
  }, [queryInput, urlQuery, updateUrlParams]);

  const handleModeChange = (nextMode: "all" | TransactionMode) => {
    // Reset priceRange when switching Buy/Rent so incompatible tiers never cause false empty states
    updateUrlParams({
      mode: nextMode === "all" ? null : nextMode,
      price: null,
    });
  };

  const resetAllFilters = () => {
    setQueryInput("");
    router.replace("/properties", { scroll: false });
  };

  const priceOptions = useMemo(() => getPriceRangesForMode(mode), [mode]);

  const filteredProperties = useMemo(
    () =>
      filterAndSortProperties(properties, {
        mode,
        category,
        priceRange,
        minBeds,
        enclave,
        query: queryInput,
        sort,
      }),
    [properties, mode, category, priceRange, minBeds, enclave, queryInput, sort]
  );

  const fallbackFeatured = useMemo(
    () => properties.filter((p) => p.featured).slice(0, 3),
    [properties]
  );

  // Build list of active filter chips
  const activeChips: { key: string; label: string; onClear: () => void }[] = [];
  if (mode !== "all") {
    activeChips.push({
      key: "mode",
      label: mode === "buy" ? "For Sale" : "Executive Lease",
      onClear: () => handleModeChange("all"),
    });
  }
  if (category !== "all") {
    activeChips.push({
      key: "type",
      label: CATEGORY_LABELS[category],
      onClear: () => updateUrlParams({ type: null }),
    });
  }
  if (priceRange !== "all" && mode !== "all") {
    const matched = priceOptions.find((o) => o.value === priceRange);
    if (matched) {
      activeChips.push({
        key: "price",
        label: matched.label,
        onClear: () => updateUrlParams({ price: null }),
      });
    }
  }
  if (minBeds > 0) {
    activeChips.push({
      key: "beds",
      label: `${minBeds}+ Bedrooms`,
      onClear: () => updateUrlParams({ beds: null }),
    });
  }
  if (enclave) {
    activeChips.push({
      key: "enclave",
      label: `Enclave: ${enclave}`,
      onClear: () => updateUrlParams({ enclave: null }),
    });
  }
  if (queryInput.trim()) {
    activeChips.push({
      key: "q",
      label: `Search: “${queryInput.trim()}”`,
      onClear: () => {
        setQueryInput("");
        updateUrlParams({ q: null });
      },
    });
  }

  const pageTitle =
    mode === "buy"
      ? "Residences for Sale"
      : mode === "rent"
      ? "Executive Rentals"
      : "All Curated Residences";

  const pageEyebrow =
    mode === "buy"
      ? "Private Acquisitions · Philippines"
      : mode === "rent"
      ? "Executive Leasing · Philippines"
      : "Curated Portfolio · Philippines";

  return (
    <div>
      {/* =====================================================================
          1. EDITORIAL PAGE HEADER
         ===================================================================== */}
      <section className="border-b border-hairline bg-canvas py-12 lg:py-16">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow-rule">{pageEyebrow}</span>
              <h1 className="mt-5 font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.015em] text-ink sm:text-[48px]">
                {pageTitle}
              </h1>
            </div>

            <p
              aria-live="polite"
              className="text-[13px] font-medium tabular-nums tracking-[0.04em] text-ink-secondary"
            >
              Showing {filteredProperties.length} of {properties.length}{" "}
              {properties.length === 1 ? "Residence" : "Residences"}
            </p>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          2. STICKY ARCHITECTURAL FILTER BAR (DESKTOP) & MOBILE TRIGGER
         ===================================================================== */}
      <section
        aria-label="Filter and sort residences"
        className="sticky top-16 z-30 border-b border-hairline bg-surface lg:top-[72px]"
      >
        <Container className="py-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Left: Buy / Rent / All Segmented Control + Mobile Filter Trigger */}
            <div className="flex items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Transaction type"
                className="inline-flex border border-hairline bg-canvas p-0.5"
              >
                {(
                  [
                    { value: "all", label: "All" },
                    { value: "buy", label: "Buy" },
                    { value: "rent", label: "Rent" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => handleModeChange(item.value)}
                    aria-pressed={mode === item.value}
                    className={`min-h-[40px] px-4 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      mode === item.value
                        ? "bg-olive text-surface"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Mobile Filter Drawer Button */}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 border border-hairline bg-surface px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink lg:hidden cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Filters</span>
                {activeChips.length > 0 ? (
                  <span className="bg-olive px-1.5 py-0.5 text-[10px] tabular-nums text-surface">
                    {activeChips.length}
                  </span>
                ) : null}
              </button>
            </div>

            {/* Desktop Inline Controls */}
            <div className="hidden lg:flex lg:flex-1 lg:flex-wrap lg:items-center lg:justify-end lg:gap-2.5 xl:flex-nowrap xl:gap-3">
              {/* Keyword Search */}
              <div className="relative w-44 xl:w-60">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <label htmlFor="catalog-search" className="sr-only">
                  Search residences by keyword or enclave
                </label>
                <input
                  id="catalog-search"
                  type="search"
                  value={queryInput}
                  onChange={(e) => setQueryInput(e.target.value)}
                  placeholder="Search enclave or name..."
                  className="h-11 w-full rounded-[2px] border border-hairline bg-canvas pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-muted focus:border-ink focus:bg-surface focus:outline-none"
                />
              </div>

              {/* Property Type */}
              <label htmlFor="filter-type" className="sr-only">
                Property type
              </label>
              <select
                id="filter-type"
                value={category}
                onChange={(e) => updateUrlParams({ type: e.target.value })}
                className="h-11 shrink-0 whitespace-nowrap rounded-[2px] border border-hairline bg-canvas px-3 text-[13px] text-ink focus:border-ink focus:bg-surface focus:outline-none cursor-pointer"
              >
                <option value="all">All Types</option>
                <option value="residence">House &amp; Lot</option>
                <option value="penthouse">Penthouse &amp; Loft</option>
                <option value="villa">Private Villa</option>
              </select>

              {/* Context-Aware PHP Price Range */}
              <label htmlFor="filter-price" className="sr-only">
                Price range in PHP
              </label>
              <select
                id="filter-price"
                value={mode === "all" ? "all" : priceRange}
                disabled={mode === "all"}
                onChange={(e) => updateUrlParams({ price: e.target.value })}
                className="h-11 shrink-0 whitespace-nowrap rounded-[2px] border border-hairline bg-canvas px-3 text-[13px] text-ink focus:border-ink focus:bg-surface focus:outline-none disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer"
              >
                {priceOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              {/* Minimum Bedrooms */}
              <label htmlFor="filter-beds" className="sr-only">
                Minimum bedrooms
              </label>
              <select
                id="filter-beds"
                value={String(minBeds)}
                onChange={(e) => updateUrlParams({ beds: e.target.value })}
                className="h-11 shrink-0 whitespace-nowrap rounded-[2px] border border-hairline bg-canvas px-3 text-[13px] text-ink focus:border-ink focus:bg-surface focus:outline-none cursor-pointer"
              >
                <option value="0">Any Beds</option>
                <option value="2">2+ Beds</option>
                <option value="3">3+ Beds</option>
                <option value="4">4+ Beds</option>
                <option value="5">5+ Beds</option>
              </select>

              {/* Sort Order */}
              <label htmlFor="filter-sort" className="sr-only">
                Sort residences
              </label>
              <select
                id="filter-sort"
                value={sort}
                onChange={(e) => updateUrlParams({ sort: e.target.value })}
                className="h-11 shrink-0 whitespace-nowrap rounded-[2px] border border-hairline bg-surface px-3 text-[13px] font-medium text-ink focus:border-ink focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="area-desc">Largest Floor Area</option>
              </select>
            </div>
          </div>

          {/* Active Filter Chips */}
          {activeChips.length > 0 ? (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-hairline pt-3">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onClear}
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-[2px] border border-hairline bg-subtle px-3 text-[12px] text-ink transition-colors hover:border-ink cursor-pointer"
                >
                  <span>{chip.label}</span>
                  <X className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetAllFilters}
                className="ml-1 inline-flex min-h-[32px] items-center gap-1 px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-bronze transition-colors hover:text-ink cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                Reset All
              </button>
            </div>
          ) : null}
        </Container>
      </section>

      {/* =====================================================================
          3. PROPERTY CATALOG GRID OR CALM EMPTY STATE
         ===================================================================== */}
      <section className="bg-canvas py-14 lg:py-20">
        <Container>
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProperties.map((property, index) => (
                <PropertyCard
                  key={property.slug}
                  property={property}
                  priority={index < 3}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-16">
              <div className="border border-hairline bg-subtle px-6 py-14 text-center sm:px-12">
                <span className="eyebrow-rule">No Exact Matches</span>
                <h2 className="mt-5 font-serif text-[30px] font-normal text-ink sm:text-[36px]">
                  No residences match your current criteria.
                </h2>
                <p className="mx-auto mt-3 max-w-[48ch] text-[15px] text-ink-secondary">
                  Try widening your bedroom count, switching between Buy and
                  Executive Lease, or clearing filters to browse our full
                  curated portfolio.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <Button variant="primary" onClick={resetAllFilters}>
                    Reset All Filters
                  </Button>
                  <ButtonLink href="/inquire" variant="editorial">
                    Request a Bespoke Search
                  </ButtonLink>
                </div>
              </div>

              <div>
                <div className="mb-8 border-b border-hairline pb-4">
                  <h3 className="font-serif text-[28px] font-normal text-ink">
                    Featured Residences You May Appreciate
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {fallbackFeatured.map((property) => (
                    <PropertyCard key={property.slug} property={property} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Discreet Concierge Footer Banner */}
          <div className="mt-20 flex flex-col gap-6 border-t border-hairline pt-12 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                Bespoke Advisory
              </p>
              <p className="mt-1 font-serif text-[26px] text-ink">
                Seeking a specific enclave or private off-market brief?
              </p>
            </div>
            <ButtonLink href="/inquire" variant="editorial">
              Speak With an Advisor
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          4. MOBILE SLIDE-OVER FILTER DRAWER
         ===================================================================== */}
      <AnimatePresence>
        {mobileFiltersOpen ? (
          <div
            className="fixed inset-0 z-50 flex justify-end lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Filter residences"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-dark/45"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26, ease: DRAWER_EASE }}
              className="relative z-10 flex h-full w-full max-w-[380px] flex-col border-l border-hairline bg-canvas"
            >
              <div className="flex items-center justify-between border-b border-hairline bg-surface px-6 py-4">
                <h2 className="font-serif text-[24px] text-ink">
                  Refine Portfolio
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex h-11 w-11 items-center justify-center text-ink-secondary hover:text-ink cursor-pointer"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
                {/* Keyword */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="mobile-search"
                    className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                  >
                    Keyword or Enclave
                  </label>
                  <input
                    id="mobile-search"
                    type="search"
                    value={queryInput}
                    onChange={(e) => setQueryInput(e.target.value)}
                    placeholder="e.g. Veranda Grove, Penthouse"
                    className="h-12 rounded-[2px] border border-hairline bg-surface px-4 text-[15px] text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                {/* Type */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="mobile-type"
                    className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                  >
                    Property Type
                  </label>
                  <select
                    id="mobile-type"
                    value={category}
                    onChange={(e) => updateUrlParams({ type: e.target.value })}
                    className="h-12 rounded-[2px] border border-hairline bg-surface px-4 text-[15px] text-ink focus:border-ink focus:outline-none"
                  >
                    <option value="all">All Property Types</option>
                    <option value="residence">House &amp; Lot Residence</option>
                    <option value="penthouse">Penthouse &amp; Sky Loft</option>
                    <option value="villa">Private Villa</option>
                  </select>
                </div>

                {/* Price */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="mobile-price"
                    className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                  >
                    Price Range (PHP)
                  </label>
                  <select
                    id="mobile-price"
                    value={mode === "all" ? "all" : priceRange}
                    disabled={mode === "all"}
                    onChange={(e) => updateUrlParams({ price: e.target.value })}
                    className="h-12 rounded-[2px] border border-hairline bg-surface px-4 text-[15px] text-ink focus:border-ink focus:outline-none disabled:opacity-55"
                  >
                    {priceOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Bedrooms */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="mobile-beds"
                    className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                  >
                    Minimum Bedrooms
                  </label>
                  <select
                    id="mobile-beds"
                    value={String(minBeds)}
                    onChange={(e) => updateUrlParams({ beds: e.target.value })}
                    className="h-12 rounded-[2px] border border-hairline bg-surface px-4 text-[15px] text-ink focus:border-ink focus:outline-none"
                  >
                    <option value="0">Any Bedrooms</option>
                    <option value="2">2+ Bedrooms</option>
                    <option value="3">3+ Bedrooms</option>
                    <option value="4">4+ Bedrooms</option>
                    <option value="5">5+ Bedrooms</option>
                  </select>
                </div>

                {/* Sort */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="mobile-sort"
                    className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                  >
                    Sort Order
                  </label>
                  <select
                    id="mobile-sort"
                    value={sort}
                    onChange={(e) => updateUrlParams({ sort: e.target.value })}
                    className="h-12 rounded-[2px] border border-hairline bg-surface px-4 text-[15px] text-ink focus:border-ink focus:outline-none"
                  >
                    <option value="featured">Featured First</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="area-desc">Largest Floor Area</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-hairline bg-surface px-6 py-4">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => setMobileFiltersOpen(false)}
                >
                  Show {filteredProperties.length}{" "}
                  {filteredProperties.length === 1 ? "Residence" : "Residences"}
                </Button>
                {activeChips.length > 0 ? (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="w-full py-2 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                ) : null}
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
