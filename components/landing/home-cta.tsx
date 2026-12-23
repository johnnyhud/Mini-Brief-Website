import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const base =
  "landing-action inline-flex min-h-12 items-center justify-center gap-3 rounded-xl px-5 text-sm font-semibold";

/** The home page's two button styles: solid blue, and a cream outline. */
export function HomeCta({
  href,
  label,
  variant,
}: {
  href: string;
  label: string;
  variant: "primary" | "secondary";
}) {
  return (
    <a
      href={href}
      className={cn(
        base,
        variant === "primary"
          ? "bg-[#3A5FDC] text-white hover:bg-[#3352C8]"
          : "border border-brand-ink/20 bg-home-card text-brand-ink hover:border-brand-ink/40",
      )}
    >
      {label}
      {variant === "primary" && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
    </a>
  );
}
