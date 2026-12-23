"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { CrmLeadIntent } from "@/lib/crm-lead";
import { cn } from "@/lib/utils";
import { CrmLeadModal } from "./crm-lead-modal";

const base =
  "landing-action inline-flex min-h-12 items-center justify-center gap-3 rounded-xl px-5 text-sm font-semibold";

/** The CRM section's buttons, solid blue or a white outline. Each opens the lead form for its intent. */
export function HomeCta({
  intent,
  label,
  variant,
}: {
  intent: CrmLeadIntent;
  label: string;
  variant: "primary" | "secondary";
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={cn(
          base,
          variant === "primary"
            ? "bg-[#3A5FDC] text-white hover:bg-[#3352C8]"
            : "border border-brand-ink/20 bg-white text-brand-ink hover:border-brand-ink/40",
        )}
      >
        {label}
        {variant === "primary" && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
      </button>
      {open && <CrmLeadModal intent={intent} onClose={() => setOpen(false)} />}
    </>
  );
}
