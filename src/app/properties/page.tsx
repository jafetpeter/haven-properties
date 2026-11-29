import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllProperties } from "@/lib/properties";
import { PropertyCatalog } from "@/components/property/PropertyCatalog";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Curated Residences — Buy & Executive Rentals",
  description:
    "Explore Haven Properties' curated portfolio of fictional Philippine architectural homes for sale and turnkey executive rentals, filterable by price in PHP, bedrooms, and enclave.",
};

function CatalogFallback() {
  return (
    <div className="bg-canvas py-16">
      <Container>
        <div className="h-10 w-64 bg-subtle" />
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-4">
              <div className="aspect-[4/3] w-full bg-subtle" />
              <div className="h-4 w-32 bg-subtle" />
              <div className="h-6 w-56 bg-subtle" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default function PropertiesPage() {
  const properties = getAllProperties();

  return (
    <Suspense fallback={<CatalogFallback />}>
      <PropertyCatalog properties={properties} />
    </Suspense>
  );
}
