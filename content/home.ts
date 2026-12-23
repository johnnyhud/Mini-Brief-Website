/**
 * Shared marketing copy for the home page. Portal URLs come from lib/portal.ts,
 * contact details from lib/brand.ts.
 */
import { PORTAL_GET_STARTED_URL, PORTAL_SIGN_IN_URL } from "../lib/portal.ts";
import { FOUNDING_SHOP_MAILTO, WALKTHROUGH_MAILTO } from "../lib/brand.ts";
import type { ShotKey } from "./shots";

const WALKTHROUGH = "Book a 15-min shop walkthrough";
const APPLY = "Apply as a Founding Shop";

export const nav = {
  anchors: [
    { label: "Product", href: "#product" },
    { label: "Switching", href: "#switching" },
    { label: "Founding Shops", href: "#founding" },
    { label: "FAQ", href: "#faq" },
  ],
  signIn: { label: "Sign in", href: PORTAL_SIGN_IN_URL },
  walkthrough: { label: "Book a walkthrough", href: WALKTHROUGH_MAILTO },
} as const;

export const hero = {
  eyebrow: "For custom print, embroidery & decorated apparel shops",
  h1: "From customer email to shipped order, in one shop workspace.",
  sub: "MiniBrief puts your team's inbox and your shop's CRM in one place. Turn a customer email into a quote, pull live S&S Activewear and SanMar products onto the order, print a clean work order, track every box in the warehouse, and ship, without hopping between Outlook, Printavo and spreadsheets.",
  primary: { label: WALKTHROUGH, href: WALKTHROUGH_MAILTO },
  secondary: { label: APPLY, href: "#founding" },
} as const;

export const pillars = {
  id: "product",
  h2: "One workspace, from the first email to the last box.",
  intro: "Built for the way a decorated apparel shop actually runs.",
  items: [
    {
      title: "Team inbox that starts the job",
      body: "Shared shop inboxes in Gmail and Outlook, with an assignee, open/done status, Rush and due dates on every thread. Hit Quote this email and the customer's request becomes a quote, with the thread linked to the order.",
    },
    {
      title: "Quotes and orders with live supplier catalogs",
      body: "Connect your shop's own S&S Activewear and SanMar accounts to see live price, stock and product photos on each order line. Quotes and orders print as sharp, shop-grade PDFs and work orders for the floor.",
    },
    {
      title: "Box-level warehouse tracking",
      body: "See where every box is: what's received, what's ready for the press, and what's still missing. Scan Station and the warehouse map show what's inside each box.",
    },
    {
      title: "Shipping, and bringing your history with you",
      body: "Move orders from production to shipped in one flow. Coming from Printavo or spreadsheets? Import customers and orders from a Printavo CSV export or any CSV or Excel file, previewed before anything is saved.",
    },
  ],
} as const;

export const switching = {
  id: "switching",
  h2: "Built by a shop owner, for shops that have outgrown Printavo and spreadsheets.",
  body: "MiniBrief comes from running a decorated apparel business, where customer emails, quotes, supplier orders, boxes and shipping lived in different tools. We built the workspace we wanted on our own floor: the email and the order side by side, live supplier data on every line, and every box accounted for.",
  points: [
    "Email and order in one place: no copying details from a thread into a separate CRM.",
    "Live S&S Activewear and SanMar data on the order, not a stale price sheet.",
    "Switch without starting over: import your Printavo CSV or spreadsheet export.",
  ],
} as const;

/** The portal signup link the guide and /for pages end on. Not used on the home page. */
export const getStarted = { label: "Get started", href: PORTAL_GET_STARTED_URL } as const;

export const inlineCta = {
  label: "Get started",
} as const;

export const whoItsFor = {
  eyebrow: "Who it's for",
  h2: "Made for work that runs on email.",
  cards: [
    {
      title: "Small professional-services teams",
      body: "Client email is the work. Your morning Brief shows what needs a reply, and the Promise Ledger keeps what you told each client you'd do in view.",
    },
    {
      title: "Brokers",
      body: "Sender Guard checks each message for risk, including look-alike domains, so you can act on a request with more confidence, and the Promise Ledger keeps follow-ups from slipping.",
    },
    {
      title: "Agencies",
      body: "Bring Gmail and Outlook into one brief, get replies drafted for you to review, and keep every client promise in view.",
    },
  ],
} as const;

export const whatItDoes = {
  eyebrow: "What it does",
  h2: "One place to move your day forward.",
  intro: "A clearer view of your email, with the next step already in reach.",
  tabs: ["Your brief", "Draft replies", "Promise Ledger", "Connected inboxes"],
  explore: "Try it in the demo",
  blocks: [
    {
      title: "One brief, not a pile.",
      body: "Open MiniBrief and get one ranked brief: what needs a reply, what's waiting on someone else, and what can wait. Long threads come with the key points and the next step already pulled out.",
      shot: "brief" satisfies ShotKey,
    },
    {
      title: "Replies, drafted.",
      body: "Approve, decline, follow up, or schedule. Choose your intent and MiniBrief drafts the reply for you to review. Turn on voice matching and it learns from your own sent mail.",
      shot: "reply" satisfies ShotKey,
    },
    {
      title: "Promise Ledger.",
      body: "MiniBrief spots commitments in both directions: what you told a client you'd do, and what they said they'd send you. It keeps the list so nothing slips because a thread went quiet.",
      shot: "promises" satisfies ShotKey,
    },
    {
      title: "Every inbox, one place.",
      body: "Connect Gmail and Outlook side by side, more than one of each if you like, and get one brief across all of them.",
      shot: "inboxes" satisfies ShotKey,
    },
  ],
  closing:
    "Also included: Ask MiniBrief for questions about your mail, a timed Focus session for working through replies, scheduled send, a notice when a send bounces, Smart Folders you describe in plain English, meeting prep from your calendar, catch-up reports after time away, VIP alerts when someone important goes quiet, a tone check before you send, and one-click unsubscribe.",
} as const;

export const privacy = {
  id: "privacy",
  eyebrow: "Private by design",
  h2: "Message bodies are not stored on our servers.",
  lines: [
    "Our server reads the mailboxes you connect, keeps a rolling 90 days of subjects, senders and previews, and never keeps a message body.",
    "AI requests go to one named provider, Anthropic, and Anthropic's terms forbid training on your data.",
    "No analytics, no telemetry, no tracking.",
    "Disconnect a mailbox and everything read from it is deleted at once; delete your account and everything goes.",
  ],
  link: { label: "How it's built", href: "/security" },
} as const;

/**
 * Every control here is documented on /security or in the evidence pack
 * for cloud.minibrief.app; the source is noted per item.
 */
export const security = {
  id: "security",
  eyebrow: "Security",
  h2: "Secure by construction.",
  intro: "These are not policies we promise to follow. They are how MiniBrief is built.",
  groups: [
    {
      title: "Protection in your inbox",
      items: [
        {
          title: "A risk verdict on every message.",
          body: "Sender Guard judges each incoming message against a baseline built from your own mail: who writes to you, how often, and whether their mail passes authentication. A tier, the reasons and the evidence, and you can overturn any verdict.",
          // security plan S0/S1 (shipped 2026-09-22); PRIVACY.md "What we store about your mail"
        },
        {
          title: "Look-alike domains, caught on arrival.",
          body: "A sender imitating a domain you correspond with is called out, and MiniBrief watches about 150 look-alikes of your own domain so mail from one that gets registered is high risk from its first message.",
          // security plan S4 (shipped, DNS-only)
        },
        {
          title: "Links and attachments checked first.",
          body: "For the messages a phish arrives as, links and attachments are judged on the server before you open the mail, and a high-risk finding is pushed to your browser within minutes.",
          // security plan S1 (shipped)
        },
        {
          title: "A guard on Send.",
          body: "A look-alike of a domain you write to, or bank details and credentials headed to an outside address, stop a send until you confirm. A normal reply adds no step.",
          // security plan S3 (shipped)
        },
        {
          title: "A mailbox audit every six hours.",
          body: "Filters that forward, delete or hide your mail are the classic sign of a compromised account. MiniBrief finds them in Gmail, tells you, and removes a bad one with one click.",
          // security plan S2 (shipped, Gmail-first)
        },
        {
          title: "Your domain's posture.",
          body: "SPF, DKIM, DMARC and MTA-STS for your own domain, checked weekly straight from DNS, with the record to add for each gap where there is one.",
          // security plan S4 (shipped)
        },
      ],
    },
    {
      title: "Under the hood",
      items: [
        {
          title: "Message bodies are not stored.",
          body: "Our server keeps a rolling 90 days of subjects, senders and previews so your brief is ready when you open it. A message's body is fetched from your mailbox only when you open it, and is not kept.",
          // PRIVACY.md "The short version", "How long we keep it"
        },
        {
          title: "A subject line and about 120 characters, by default.",
          body: "That is all sorting sends to the AI. Full message text goes out only for the features you use on a message you opened, capped in length.",
          // PRIVACY.md "AI features"
        },
        {
          title: "The AI sees only what a feature needs.",
          body: "Both the web app and the background worker call Anthropic, scoped to the feature: a subject and short preview for sorting, and the opened message for features you use. Anthropic's terms forbid training on your data.",
          // PRIVACY.md "AI features"
        },
        {
          title: "Mailbox grants are sealed at rest.",
          body: "The OAuth grant that connects Gmail or Outlook is encrypted with AES-256-GCM before it is written, under a key that never lives in the database, and your browser never receives it.",
          // PRIVACY.md "The permission"
        },
        {
          title: "Sign-in built to resist brute force.",
          body: "Passwords are at least 12 characters, checked against leaked-password lists, and stored only as bcrypt hashes by our auth provider. Two-factor authentication is a switch away. Sign-in and code entry are rate-limited.",
          // portal MfaSection
        },
        {
          title: "Short-lived access tokens.",
          body: "Access tokens expire after an hour and refresh tokens rotate; signing out revokes every session and wipes the local cache. Session cookies are HttpOnly, Secure, and SameSite.",
          // session and token handling
        },
        {
          title: "Every row is guarded in the database.",
          body: "Access control runs as PostgreSQL row-level security on every table, below the API, so the database itself decides what each signed-in user can see. No staff tool reads mail rows.",
          // PRIVACY.md "Who can read it"
        },
        {
          title: "Card details never touch us.",
          body: "Card details are entered on Stripe's own checkout page, a PCI-DSS Level 1 provider, and never reach MiniBrief.",
          // /security "Payments"
        },
      ],
    },
  ],
  alsoLead: "Also:",
  also: [
    "TLS 1.2 or better on every connection",
    "A Content Security Policy that forbids embedding MiniBrief in another site",
    "Only the OAuth scopes a feature needs, with access you can revoke at any time",
    "Dependencies audited for known vulnerabilities",
    "Secrets kept in a secrets store, never in the app",
    "Auto-quarantine of high-risk mail, if you switch it on",
  ],
  // security plan S1 (auto-quarantine opt-in)
  link: { label: "Read the full Security page", href: "/security" },
} as const;

export const different = {
  eyebrow: "Why MiniBrief",
} as const;

export const howItWorks = {
  id: "how-it-works",
  eyebrow: "How it works",
  h2: "Up and running in a few minutes.",
  steps: [
    {
      title: "Create your account",
      body: "Sign up with your email. Every account starts with a trial.",
    },
    {
      title: "Connect Gmail or Outlook",
      body: "Sign in with Google or Microsoft. Work or school Outlook accounts usually need a one-time approval from a Microsoft 365 admin.",
    },
    {
      title: "Open your brief",
      body: "MiniBrief reads your inbox and hands you the first brief. Come back each morning, or whenever you need to know where things stand.",
    },
  ],
} as const;

// The FAQ lives in ./faq.ts so tests can import it without the "@/" alias.
export { faq, type FaqItem } from "./faq.ts";

export const founding = {
  id: "founding",
  h2: "Become a Founding Shop.",
  body: "We're onboarding a small group of print, embroidery and apparel shops first. Founding Shops get a hands-on setup, help bringing over their customers and orders, and a direct line to the founders as we build.",
  primary: { label: APPLY, href: FOUNDING_SHOP_MAILTO },
  secondary: { label: WALKTHROUGH, href: WALKTHROUGH_MAILTO },
  note: "No commitment. We'll show you your own workflow in 15 minutes.",
} as const;

/** /why-minibrief closes on this; the home page no longer does. */
export const cta = {
  h2: "Make room for the work that matters.",
  body: "MiniBrief is in beta for Gmail and Outlook. Create an account, connect a mailbox, and your first brief is minutes away.",
  primary: { label: "Get started", href: PORTAL_GET_STARTED_URL },
} as const;

export const footer = {
  tagline: "Mail + CRM for custom print, embroidery and decorated apparel shops.",
  product: {
    heading: "Product",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "How it works, step by step", href: "/how-it-works" },
      { label: "Why MiniBrief", href: "/why-minibrief" },
      { label: "Guides", href: "/guides" },
      { label: "Changelog", href: "/changelog" },
      { label: "Sign in", href: PORTAL_SIGN_IN_URL },
      { label: WALKTHROUGH, href: WALKTHROUGH_MAILTO },
    ],
  },
  whoItsFor: {
    heading: "Who it's for",
    links: [
      { label: "Real estate agents", href: "/for/real-estate-agents" },
      { label: "Agencies and consultancies", href: "/for/agencies-and-consultancies" },
      { label: "Trades and local services", href: "/for/trades-and-local-services" },
    ],
  },
  legal: {
    heading: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Security", href: "/security" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
  contact: { heading: "Contact", linkedInLabel: "LinkedIn" },
  copyright: "© 2026 MiniBrief",
} as const;

export const metadata = {
  title: "MiniBrief: Mail + CRM for print and apparel shops",
  description:
    "The team inbox, quotes, orders, live S&S Activewear and SanMar catalogs, work orders, warehouse and shipping for custom print, embroidery and apparel shops, in one workspace.",
} as const;

export interface DemoVideoConfig {
  enabled: boolean;
  /** Self-hosted URLs. */
  webm: string;
  mp4: string;
  /** A local file. */
  poster: string;
}

export const demoVideo: DemoVideoConfig = { enabled: false, webm: "", mp4: "", poster: "" };
