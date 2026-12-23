import { crm } from "@/content/home";
import { cn } from "@/lib/utils";
import { Section } from "./section";
import { BoxesMock, CatalogMock, FrostedPreview, InboxMock, ShippingMock } from "./shop-mocks";

const mocks = [InboxMock, CatalogMock, BoxesMock, ShippingMock];

export function Crm() {
  return (
    <Section id={crm.id} className="border-t border-brand-ink/10 bg-home-band">
      <div className="max-w-3xl">
        <p className="inline-flex rounded-full bg-brand-ink px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F0E8D5]">
          {crm.badge}
        </p>
        <h2 className="mt-6 text-4xl font-medium leading-[1.08] tracking-[-0.045em] text-brand-ink sm:text-5xl">
          {crm.h2}
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-[#475569]">{crm.intro}</p>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {crm.pillars.map((pillar) => (
          <li key={pillar.title} className="rounded-2xl border border-home-line bg-home-card p-6">
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-brand-ink">{pillar.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-[#475569]">{pillar.body}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <FrostedPreview>
          <div className="grid items-start gap-5 md:grid-cols-2">
            {mocks.map((Mock, index) => (
              // One drawing is enough behind the card on a phone.
              <div key={index} className={cn("min-w-0", index > 0 && "hidden md:block")}>
                <Mock />
              </div>
            ))}
          </div>
        </FrostedPreview>
      </div>
    </Section>
  );
}
