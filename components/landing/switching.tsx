import { Check } from "lucide-react";
import { switching } from "@/content/home";
import { Section } from "./section";

export function Switching() {
  return (
    <Section id={switching.id} className="border-t border-brand-ink/10">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <h2 className="text-4xl font-medium leading-[1.08] tracking-[-0.045em] text-brand-ink sm:text-5xl">
          {switching.h2}
        </h2>
        <p className="text-lg leading-[1.7] text-[#475569]">{switching.body}</p>
      </div>
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {switching.points.map((point) => (
          <li key={point} className="rounded-2xl border border-home-line bg-home-card p-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-home-band text-[#3A5FDC]">
              <Check className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="mt-4 text-base leading-relaxed text-brand-ink">{point}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
