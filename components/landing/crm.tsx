import { crm } from "@/content/home";
import { HomeCta } from "./home-cta";
import { Section } from "./section";
import { FrostedPreview, OrdersMock } from "./shop-mocks";

export function Crm() {
  return (
    <Section id={crm.id} className="border-b border-brand-ink/10 bg-home-band">
      <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <div>
          <p className="inline-flex rounded-full bg-brand-ink px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F0E8D5]">
            {crm.badge}
          </p>
          <h2 className="mt-6 text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-brand-ink">
            {crm.h2}
          </h2>
        </div>
        <div>
          <p className="text-lg leading-relaxed text-[#475569]">{crm.intro}</p>
          <div className="mt-6">
            <HomeCta {...crm.founding} variant="secondary" />
          </div>
        </div>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {crm.pillars.map((pillar) => (
          <li key={pillar.title} className="rounded-2xl border border-home-line bg-home-card p-6">
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-brand-ink">{pillar.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-[#475569]">{pillar.body}</p>
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <FrostedPreview>
          <OrdersMock />
        </FrostedPreview>
      </div>
    </Section>
  );
}
