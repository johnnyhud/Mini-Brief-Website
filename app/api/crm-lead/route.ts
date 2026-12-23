import { parseCrmLead, type CrmLead } from "../../../lib/crm-lead.ts";

const LEAD_INBOX = "michael@minibrief.app";
const DEFAULT_FROM = "MiniBrief <hello@mail.minibrief.app>";

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
/** Per server instance, so a speed bump rather than a hard limit. */
const recentByIp = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, times] of recentByIp) {
    const recent = times.filter((t) => now - t < RATE_WINDOW_MS);
    if (recent.length) recentByIp.set(key, recent);
    else recentByIp.delete(key);
  }
  const times = recentByIp.get(ip) ?? [];
  if (times.length >= RATE_LIMIT) return true;
  recentByIp.set(ip, [...times, now]);
  return false;
}

type Email = { to: string; reply_to: string; subject: string; text: string };

/** True once Resend accepts the email. Logs the status only: no key, no lead details. */
async function send(apiKey: string, kind: string, email: Email): Promise<boolean> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.RESEND_FROM_EMAIL || DEFAULT_FROM, ...email, to: [email.to] }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`crm-lead: ${kind} email rejected by Resend (${res.status})`);
    return res.ok;
  } catch {
    console.error(`crm-lead: ${kind} email could not reach Resend`);
    return false;
  }
}

function notification(lead: CrmLead): Email {
  const founding = lead.intent === "founding_shop";
  return {
    to: LEAD_INBOX,
    reply_to: lead.email,
    subject: `${founding ? "[Founding Shop Application]" : "[MiniBrief CRM Walkthrough]"} ${lead.shopName}`,
    text: [
      `Request: ${founding ? "Founding Shop application" : "15-min CRM walkthrough"}`,
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      `Shop: ${lead.shopName}`,
      `Uses today: ${lead.currentSetup || "Not given"}`,
      `Phone / best time to talk: ${lead.notes || "Not given"}`,
    ].join("\n"),
  };
}

function confirmation(lead: CrmLead): Email {
  // This goes to an unverified address, so nothing free-form is echoed back:
  // only a first name, and only if it looks like one.
  const first = lead.name.split(" ")[0];
  const greeting = /^[\p{L}\p{M}'’-]{1,30}$/u.test(first) ? `Hi ${first},` : "Hi there,";
  const thanks =
    lead.intent === "founding_shop"
      ? "Thanks for applying to be a MiniBrief Founding Shop."
      : "Thanks for asking to see MiniBrief CRM.";
  return {
    to: lead.email,
    reply_to: LEAD_INBOX,
    subject: "Got your MiniBrief CRM request",
    text: `${greeting}\n\n${thanks} I'll follow up shortly with a couple of 15-minute times.\n\nIf there's anything you'd like me to know first, just reply to this email.\n\nMichael\nMiniBrief`,
  };
}

function fail(error: string, status: number) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }
  if (typeof body !== "object" || body === null) return fail("Invalid request.", 400);
  const fields = body as Record<string, unknown>;

  // Honeypot: people never see this field, so tell bots it worked.
  if (fields.website) return Response.json({ ok: true });

  const parsed = parseCrmLead(fields);
  if ("error" in parsed) return fail(parsed.error, 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return fail("Too many requests. Please try again in a few minutes.", 429);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("crm-lead: RESEND_API_KEY is not set");
    return fail(
      process.env.NODE_ENV === "production"
        ? `We couldn't send your request. Please email ${LEAD_INBOX}.`
        : "RESEND_API_KEY is not set. Add it to .env.local and restart the dev server.",
      500,
    );
  }

  if (!(await send(apiKey, "lead", notification(parsed.lead)))) {
    return fail(`We couldn't send your request. Please try again, or email ${LEAD_INBOX}.`, 502);
  }
  // The lead is in; a failed confirmation is logged, not shown as an error.
  await send(apiKey, "confirmation", confirmation(parsed.lead));
  return Response.json({ ok: true });
}
