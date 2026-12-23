import { pillars } from "@/content/home";
import { cn } from "@/lib/utils";
import { Section } from "./section";
import { BoxesMock, CatalogMock, InboxMock, ShippingMock } from "./shop-mocks";

const mocks = [InboxMock, CatalogMock, BoxesMock, ShippingMock];

export function Pillars() {
  return (
    <Section id={pillars.id} className="border-t border-brand-ink/10 bg-home-band">
      <div className="max-w-3xl">
        <h2 className="text-4xl font-medium leading-[1.08] tracking-[-0.045em] text-brand-ink sm:text-5xl">
          {pillars.h2}
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-[#475569]">{pillars.intro}</p>
      </div>
      <ol className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
        {pillars.items.map((item, index) => {
          const Mock = mocks[index];
          return (
            <li key={item.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={cn("min-w-0", index % 2 === 1 && "lg:order-2")}>
                <h3 className="text-2xl font-semibold leading-tight tracking-[-0.03em] text-brand-ink sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-[1.75] text-[#475569] sm:text-lg">{item.body}</p>
              </div>
              <div className="min-w-0">
                <Mock />
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
