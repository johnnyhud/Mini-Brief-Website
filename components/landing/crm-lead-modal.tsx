"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CRM_SETUPS, type CrmLeadIntent } from "@/lib/crm-lead";

/** The dialog title and the submit label. */
const titles: Record<CrmLeadIntent, string> = {
  walkthrough: "Book a 15-min CRM walkthrough",
  founding_shop: "Apply as a Founding Shop",
};

const FALLBACK_ERROR = "Something went wrong. Please try again, or email michael@minibrief.app.";

const labelClass = "block text-sm font-semibold text-[#07091A]";
const fieldClass =
  "mt-1.5 block min-h-12 w-full rounded-xl border border-[#07091A]/20 bg-white px-3.5 text-base font-normal text-[#07091A] focus:border-[#3A5FDC]";

/** Mount to open. A native modal dialog, so the browser traps focus, closes on Escape and restores focus. */
export function CrmLeadModal({ intent, onClose }: { intent: CrmLeadIntent; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const sentRef = useRef<HTMLParagraphElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const title = titles[intent];
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    nameRef.current?.focus();
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/crm-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intent, ...fields }),
      });
      if (res.ok) {
        setStatus("sent");
        return;
      }
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      setError(data?.error || FALLBACK_ERROR);
    } catch {
      setError(FALLBACK_ERROR);
    }
    setStatus("idle");
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="crm-lead-title"
      onClose={onClose}
      // The panel fills the dialog, so a press on the dialog itself is the backdrop.
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl bg-white p-0 text-left text-[#07091A] shadow-[0_24px_60px_-24px_rgba(7,9,26,0.4)] backdrop:bg-[#07091A]/50"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="crm-lead-title" className="text-2xl font-semibold leading-tight tracking-[-0.03em]">
            {title}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="-mr-2 -mt-1.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#475569] hover:bg-[#edf1ff] hover:text-[#07091A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {status === "sent" ? (
          <>
            <p ref={sentRef} tabIndex={-1} className="mt-4 text-base leading-relaxed text-[#475569] outline-none">
              Request sent — Michael will reach out shortly with a couple of 15-minute times.
            </p>
            <button
              type="button"
              onClick={close}
              className="landing-action mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#3A5FDC] px-5 text-sm font-semibold text-white hover:bg-[#3352C8]"
            >
              Done
            </button>
          </>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <label className={labelClass}>
              Your name
              <input ref={nameRef} name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
            </label>
            <label className={labelClass}>
              Work email
              <input name="email" type="email" required maxLength={254} autoComplete="email" className={fieldClass} />
            </label>
            <label className={labelClass}>
              Shop name
              <input name="shopName" required maxLength={120} autoComplete="organization" className={fieldClass} />
            </label>
            <label className={labelClass}>
              What you use today
              <select name="currentSetup" defaultValue="" className={fieldClass}>
                <option value="">Select one</option>
                {CRM_SETUPS.map((setup) => (
                  <option key={setup}>{setup}</option>
                ))}
              </select>
            </label>
            <label className={labelClass}>
              Phone or best time to talk <span className="font-normal text-[#475569]">(optional)</span>
              <input name="notes" maxLength={1000} className={fieldClass} />
            </label>
            <div aria-hidden="true" className="absolute -left-[9999px] top-0">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <p role="alert" className="text-sm font-medium text-[#9C1F14] empty:hidden">
              {error}
            </p>
            <button
              type="submit"
              aria-disabled={status === "sending"}
              className="landing-action inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#3A5FDC] px-5 text-sm font-semibold text-white hover:bg-[#3352C8] aria-disabled:cursor-wait aria-disabled:opacity-70"
            >
              {status === "sending" ? "Sending…" : title}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
