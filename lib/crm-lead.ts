/** The CRM lead form: shared by the modal, content/home.ts and /api/crm-lead. */
export type CrmLeadIntent = "walkthrough" | "founding_shop";

export const CRM_SETUPS = ["Printavo", "InkSoft", "Spreadsheets & email", "Other"] as const;

export type CrmLead = {
  intent: CrmLeadIntent;
  name: string;
  email: string;
  shopName: string;
  currentSetup: string;
  notes: string;
};

const EMAIL = /^[^\s@<>,;:"()]+@[^\s@<>,;:"()]+\.[^\s@<>,;:"().]{2,}$/;

/** A trimmed single line (these reach email subjects), capped in length. */
function line(value: unknown, max: number): string {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

export function parseCrmLead(body: Record<string, unknown>): { lead: CrmLead } | { error: string } {
  const { intent } = body;
  if (intent !== "walkthrough" && intent !== "founding_shop") return { error: "Unknown request type." };
  const name = line(body.name, 100);
  if (!name) return { error: "Please enter your name." };
  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (email.length > 254 || !EMAIL.test(email)) return { error: "Please enter a valid work email." };
  const shopName = line(body.shopName, 120);
  if (!shopName) return { error: "Please enter your shop name." };
  return {
    lead: { intent, name, email, shopName, currentSetup: line(body.currentSetup, 100), notes: line(body.notes, 1000) },
  };
}
