"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X, LayoutGrid } from "lucide-react";
import type { PropertyImage } from "@/types/property";

interface PropertyGalleryProps {
  images: PropertyImage[];
  propertyTitle: string;
}

/**
 * Editorial 7/5 Asymmetric Bento Gallery on desktop, swipe/step viewer on mobile,
 * and Deep Espresso (#171513) Fullscreen Lightbox with keyboard & focus management.
 */
export function PropertyGallery({
  images,
  propertyTitle,
}: PropertyGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const openLightbox = (index: number) => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    previousFocusRef.current?.focus();
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const primary = images[0];
  const secondary = images.slice(1, 4);

  return (
    <>
      {/* Desktop Asymmetric 7/5 Architectural Bento */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:gap-1.5">
        {/* Left 7 Cols: Dominant Architectural Frame */}
        <button
          type="button"
          onClick={() => openLightbox(0)}
          aria-label={`Open photo 1 of ${images.length} for ${propertyTitle} in fullscreen gallery`}
          className="group relative col-span-7 aspect-[4/3] w-full overflow-hidden bg-subtle text-left cursor-pointer"
        >
          <Image
            src={primary.src}
            alt={primary.alt}
            fill
            priority
            sizes="(max-width: 1280px) 60vw, 790px"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
          />
        </button>

        {/* Right 5 Cols: Supporting Architectural Frames */}
        <div className="col-span-5 grid grid-cols-2 grid-rows-2 gap-1.5">
          {secondary.map((img, idx) => {
            const actualIndex = idx + 1;
            const isTopSpan = idx === 0 && secondary.length === 3;

            return (
              <div
                key={img.src + idx}
                className={`relative overflow-hidden bg-subtle ${
                  isTopSpan ? "col-span-2" : "col-span-1"
                }`}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(actualIndex)}
                  aria-label={`Open photo ${actualIndex + 1} of ${images.length} in fullscreen gallery`}
                  className="group relative block h-full w-full cursor-pointer"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1280px) 38vw, 520px"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </button>

                {/* View All Photos Trigger on Last Frame */}
                {idx === secondary.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => openLightbox(0)}
                    className="absolute right-3.5 bottom-3.5 inline-flex min-h-[40px] items-center gap-2 border border-hairline bg-surface/95 px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-surface cursor-pointer"
                  >
                    <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>View All ({images.length})</span>
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet Clean Gallery Viewer */}
      <div className="lg:hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-subtle">
          <button
            type="button"
            onClick={() => openLightbox(mobileIndex)}
            aria-label={`Open fullscreen gallery at photo ${mobileIndex + 1}`}
            className="relative block h-full w-full cursor-pointer"
          >
            <Image
              src={images[mobileIndex].src}
              alt={images[mobileIndex].alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </button>

          {images.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() =>
                  setMobileIndex(
                    (prev) => (prev - 1 + images.length) % images.length
                  )
                }
                aria-label="Previous photograph"
                className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-hairline bg-surface/90 text-ink cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setMobileIndex((prev) => (prev + 1) % images.length)
                }
                aria-label="Next photograph"
                className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-hairline bg-surface/90 text-ink cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </>
          ) : null}

          <button
            type="button"
            onClick={() => openLightbox(mobileIndex)}
            className="absolute right-3 bottom-3 border border-hairline bg-surface/95 px-3 py-1.5 text-[11px] font-semibold tabular-nums tracking-[0.12em] text-ink cursor-pointer"
          >
            {mobileIndex + 1} / {images.length}
          </button>
        </div>
        <p className="mt-2.5 text-[12px] text-ink-muted">
          {images[mobileIndex].caption}
        </p>
      </div>

      {/* Deep Espresso Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            data-surface="dark"
            role="dialog"
            aria-modal="true"
            aria-label={`${propertyTitle} architectural photograph gallery`}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-dark text-ink-dark"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-hairline-dark px-5 py-4 sm:px-8">
              <div className="flex items-center gap-4">
                <span className="text-[11px] font-semibold tabular-nums uppercase tracking-[0.16em] text-bronze-light">
                  {lightboxIndex + 1} / {images.length}
                </span>
                <span className="hidden font-serif text-[20px] text-ink-dark sm:inline">
                  {propertyTitle}
                </span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close fullscreen gallery"
                className="inline-flex h-11 items-center gap-2 border border-hairline-dark px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-dark transition-colors hover:border-ink-dark cursor-pointer"
              >
                <span>Close</span>
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {/* Main Photograph Stage */}
            <div className="relative flex flex-1 items-center justify-center px-4 py-6 sm:px-16">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photograph"
                className="absolute left-3 z-10 inline-flex h-12 w-12 items-center justify-center border border-hairline-dark bg-dark/80 text-ink-dark transition-colors hover:border-ink-dark sm:left-6 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>

              <div className="relative h-[58vh] w-full max-w-[1100px] sm:h-[68vh]">
                <Image
                  src={images[lightboxIndex].src}
                  alt={images[lightboxIndex].alt}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-3 z-10 inline-flex h-12 w-12 items-center justify-center border border-hairline-dark bg-dark/80 text-ink-dark transition-colors hover:border-ink-dark sm:right-6 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Caption & Thumbnail Strip */}
            <div className="border-t border-hairline-dark px-5 py-4 sm:px-8">
              <div className="mx-auto flex max-w-[1100px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p
                  aria-live="polite"
                  className="text-[13px] text-ink-dark-muted"
                >
                  {images[lightboxIndex].caption}
                </p>

                <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                  {images.map((img, idx) => (
                    <button
                      key={img.src + idx}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      aria-current={idx === lightboxIndex ? "true" : undefined}
                      className={`relative h-12 w-16 shrink-0 overflow-hidden border transition-opacity cursor-pointer ${
                        idx === lightboxIndex
                          ? "border-bronze-light opacity-100"
                          : "border-hairline-dark opacity-50 hover:opacity-85"
                      }`}
                    >
                      <Image
                        src={img.src}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
