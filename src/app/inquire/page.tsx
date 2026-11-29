import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllProperties } from "@/lib/properties";
import { InquiryForm } from "@/components/forms/InquiryForm";

export const metadata: Metadata = {
  title: "Private Inquiry & Viewings",
  description:
    "Schedule an in-person or live virtual viewing, coordinate an executive lease, or request a discreet property valuation with Haven Properties.",
};

export default function InquirePage() {
  const properties = getAllProperties();

  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] bg-canvas" aria-busy="true" />
      }
    >
      <InquiryForm allProperties={properties} />
    </Suspense>
  );
}
