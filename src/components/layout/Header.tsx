"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  Bookmark,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useShortlist } from "@/context/ShortlistContext";

const leftNav = [
  { label: "Buy", href: "/properties?mode=buy" },
  { label: "Rent", href: "/properties?mode=rent" },
  { label: "Residences", href: "/properties" },
];

const rightNav = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { savedSlugs, openDrawer } = useShortlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchMode, setSearchMode] = useState<"all" | "buy" | "rent">("all");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchMode !== "all") params.set("mode", searchMode);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    const qs = params.toString();
    setSearchOpen(false);
    router.push(qs ? `/properties?${qs}` : "/properties");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-surface">
      <Container>
        <div className="grid h-16 grid-cols-[auto_1fr_auto] items-center gap-2 lg:flex lg:h-[72px] lg:items-center lg:justify-between lg:gap-6 xl:grid xl:grid-cols-[1fr_auto_1fr]">
          {/* Left Zone: Desktop Nav / Mobile Menu Trigger */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setSearchOpen(false);
              }}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
              className="-ml-2 inline-flex h-11 w-11 items-center justify-center text-ink transition-colors hover:text-bronze lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>

            <nav aria-label="Primary properties" className="hidden lg:flex lg:items-center lg:gap-5 xl:gap-7">
              {leftNav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="whitespace-nowrap py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors duration-150 hover:text-bronze"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center Zone: Centered Geometric Tracked Wordmark */}
          <div className="flex justify-center">
            <Link
              href="/"
              onClick={() => {
                setMobileMenuOpen(false);
                setSearchOpen(false);
              }}
              className="whitespace-nowrap font-sans text-[12px] font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:text-olive sm:text-[15px] sm:tracking-[0.18em] lg:text-[14px] xl:text-[16px]"
            >
              Haven Properties
            </Link>
          </div>

          {/* Right Zone: Editorial Utility Links */}
          <div className="flex items-center justify-end gap-2 lg:gap-4 xl:gap-6">
            <nav aria-label="Company and utilities" className="hidden lg:flex lg:items-center lg:gap-4 xl:gap-6">
              {rightNav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`whitespace-nowrap py-1 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-150 hover:text-bronze ${
                    pathname === item.href ? "text-bronze" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  openDrawer();
                }}
                aria-label={`Open saved shortlist (${savedSlugs.length} homes)`}
                className="inline-flex items-center gap-1.5 whitespace-nowrap py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors duration-150 hover:text-bronze cursor-pointer"
              >
                <span>Saved</span>
                <span className="tabular-nums text-ink-muted">
                  ({savedSlugs.length})
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-expanded={searchOpen}
                aria-controls="haven-search-overlay"
                className={`whitespace-nowrap py-1 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-150 hover:text-bronze cursor-pointer ${
                  searchOpen ? "text-bronze" : "text-ink"
                }`}
              >
                Search
              </button>

              <Link
                href="/inquire"
                className={`whitespace-nowrap py-1 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-150 hover:text-bronze ${
                  pathname === "/inquire"
                    ? "text-bronze"
                    : "text-ink"
                }`}
              >
                Inquire
              </Link>
            </nav>

            {/* Mobile Right Utilities */}
            <div className="flex items-center gap-1 lg:hidden">
              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setMobileMenuOpen(false);
                }}
                aria-expanded={searchOpen}
                aria-label="Toggle search"
                className="inline-flex h-11 w-11 items-center justify-center text-ink transition-colors hover:text-bronze cursor-pointer"
              >
                <Search className="h-[19px] w-[19px]" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setMobileMenuOpen(false);
                  openDrawer();
                }}
                aria-label={`Open saved shortlist (${savedSlugs.length} homes)`}
                className="relative -mr-2 inline-flex h-11 w-11 items-center justify-center text-ink transition-colors hover:text-bronze cursor-pointer"
              >
                <Bookmark className="h-[19px] w-[19px]" strokeWidth={1.5} aria-hidden="true" />
                {savedSlugs.length > 0 ? (
                  <span className="absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center bg-olive px-1 text-[10px] font-semibold tabular-nums text-surface">
                    {savedSlugs.length}
                  </span>
                ) : null}
              </button>
            </div>
          </div>
        </div>
      </Container>

      {/* Serene On-Demand Search Overlay (keeps homepage hero 100% unobstructed) */}
      {searchOpen ? (
        <div
          id="haven-search-overlay"
          role="region"
          aria-label="Search curated residences"
          className="border-t border-hairline bg-canvas py-8"
        >
          <Container size="narrow">
            <div className="mb-5 flex items-center justify-between">
              <span className="eyebrow-rule">Search Curated Residences</span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex h-10 w-10 items-center justify-center text-ink-secondary transition-colors hover:text-ink cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                {(["all", "buy", "rent"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSearchMode(mode)}
                    aria-pressed={searchMode === mode}
                    className={`min-h-[40px] rounded-[2px] border px-4 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      searchMode === mode
                        ? "border-olive bg-olive text-surface"
                        : "border-hairline bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                    }`}
                  >
                    {mode === "all"
                      ? "All Residences"
                      : mode === "buy"
                      ? "For Sale"
                      : "Executive Lease"}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="header-search-input" className="sr-only">
                  Search by residence name, enclave, or architectural feature
                </label>
                <input
                  ref={searchInputRef}
                  id="header-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search enclave, residence name, or style (e.g. Veranda Grove, Penthouse)..."
                  className="h-12 flex-1 rounded-[2px] border border-hairline bg-surface px-4 text-[15px] text-ink placeholder:text-ink-muted/80 focus:border-ink focus:outline-none focus:ring-2 focus:ring-olive/20"
                />
                <Button type="submit" variant="primary" size="lg">
                  Search
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Button>
              </div>
            </form>
          </Container>
        </div>
      ) : null}

      {/* Full-Height Mobile Navigation Drawer */}
      {mobileMenuOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-hairline bg-canvas px-6 py-8 lg:hidden"
        >
          <nav className="flex flex-col divide-y divide-hairline">
            {[
              { label: "Buy Residences", href: "/properties?mode=buy" },
              { label: "Executive Rentals", href: "/properties?mode=rent" },
              { label: "All Residences", href: "/properties" },
              { label: "About Haven", href: "/about" },
              { label: "Contact Studio", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-5 font-serif text-[28px] font-normal text-ink transition-colors hover:text-olive"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            ))}
          </nav>

          <div className="mt-8 space-y-4 border-t border-hairline pt-6">
            <ButtonLink
              href="/inquire"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              Private Inquiry
            </ButtonLink>
            <p className="text-center text-[12px] text-ink-muted">
              Haven Properties · Concept Portfolio Showcase (Philippines)
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
