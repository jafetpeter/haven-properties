import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-canvas py-28 lg:py-36">
      <Container size="narrow" className="text-center">
        <span className="eyebrow-rule">404 · Page Not Found</span>
        <h1 className="mt-6 font-serif text-[40px] font-normal leading-[1.1] text-ink sm:text-[52px]">
          This residence or page could not be found.
        </h1>
        <p className="mx-auto mt-4 max-w-[46ch] text-[15px] leading-relaxed text-ink-secondary">
          The link may have been moved, or the residence is no longer part of
          our active demonstration portfolio.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/properties" variant="primary" size="lg">
            Browse All Residences
          </ButtonLink>
          <ButtonLink href="/" variant="editorial" size="lg">
            Return Home
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
