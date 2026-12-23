import { hero } from "@/content/home";
import { HomeCta } from "./home-cta";
import { Container } from "./section";
import { FrostedPreview, OrdersMock } from "./shop-mocks";

export function Hero() {
  return (
    <section className="landing-hero relative isolate overflow-hidden pb-16 pt-12 sm:pt-16 md:pb-24 lg:pt-24">
      <div
        aria-hidden="true"
        className="landing-hero-grid pointer-events-none absolute inset-0 -z-10"
      />
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-[#3352C8]/30 bg-home-card px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3352C8]">
              {hero.pill}
            </p>
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-[#3352C8]">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3A5FDC]" />
              {hero.eyebrow}
            </p>
            <h1 className="mt-6 text-[clamp(2.4rem,5.4vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.055em] text-brand-ink">
              {hero.h1}
            </h1>
          </div>
          <div>
            <p className="text-base leading-[1.7] text-[#475569] sm:text-lg">{hero.sub}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <HomeCta {...hero.primary} variant="primary" />
              <HomeCta {...hero.secondary} variant="secondary" />
            </div>
          </div>
        </div>
        <div className="landing-demo-stage mt-12 lg:mt-16">
          <FrostedPreview>
            <OrdersMock />
          </FrostedPreview>
        </div>
      </Container>
    </section>
  );
}
