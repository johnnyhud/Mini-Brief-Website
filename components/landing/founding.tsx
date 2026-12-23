import { founding } from "@/content/home";
import { HomeCta } from "./home-cta";
import { Section } from "./section";

export function Founding() {
  return (
    <Section id={founding.id} className="border-y border-brand-ink/10 bg-home-band">
      <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <h2 className="max-w-xl text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.04] tracking-[-0.055em] text-brand-ink">
          {founding.h2}
        </h2>
        <div>
          <p className="max-w-xl text-lg leading-relaxed text-[#475569]">{founding.body}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <HomeCta {...founding.primary} variant="primary" />
            <HomeCta {...founding.secondary} variant="secondary" />
          </div>
          <p className="mt-4 text-sm text-[#475569]">{founding.note}</p>
        </div>
      </div>
    </Section>
  );
}
