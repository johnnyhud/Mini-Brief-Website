/**
 * Home page FAQ. Kept free of path-alias imports so the node:test suite can
 * import it directly; content/home.ts re-exports it.
 */
export interface FaqItem {
  q: string;
  /** Plain text, verbatim. Also what the FAQ JSON-LD emits. */
  a: string;
  /** A phrase inside `a` to render as a link. */
  link?: { text: string; href: string };
}

export const faq = {
  id: "faq",
  h2: "Questions shops ask.",
  items: [
    {
      q: "Can my team work from one inbox?",
      a: "Yes. Your shop's shared Gmail and Outlook inboxes come into one team inbox, where each thread can be assigned, marked open or done, and linked to its quote or order.",
    },
    {
      q: "Which suppliers does it connect to?",
      a: "S&S Activewear and SanMar. Each shop connects its own supplier accounts, and live price, stock and product photos show on the order line.",
    },
    {
      q: "Can I bring my Printavo data?",
      a: "Yes. Import customers and orders from a Printavo CSV export, or from any CSV or Excel file. You see a preview before anything is saved.",
    },
    {
      q: "What does it cost?",
      a: "Pricing depends on your shop's size and setup. Book a 15-min walkthrough and we'll go over what fits your shop.",
    },
    {
      q: "Do you store or read my email?",
      a: "Our server reads the mailboxes you connect so your brief is ready whenever you open it. It keeps a rolling 90 days of metadata: subjects, senders, previews, dates and what MiniBrief worked out about each message. Message bodies are not stored; one is fetched from your mailbox when you open it. The AI sees a subject and a short preview per message for sorting, which runs in the background, and the message you opened for the features you use on it; some results, like your daily Brief, are kept so you can read them back. The Privacy page lists exactly what. The full picture is on the Security page.",
      link: { text: "Security page", href: "/security" },
    },
    {
      q: "Does it work on my phone?",
      a: "Yes. MiniBrief is a web app, so there's nothing to download from an app store. On a computer it opens in any modern browser. On a phone it has its own layout with a bottom tab bar, and on iPhone you can add it to your Home Screen and open it like an app.",
    },
    {
      q: "Does it work with Gmail and Outlook?",
      a: "Yes. Connect Gmail and Outlook mailboxes, including work Microsoft 365 accounts, and MiniBrief builds one brief across all of them. See the guide to one daily brief.",
      link: { text: "See the guide to one daily brief", href: "/guides/one-daily-brief-for-gmail-and-outlook" },
    },
    {
      q: "What if my work Outlook needs IT approval?",
      a: "Some Microsoft 365 organisations require an administrator to approve new apps. MiniBrief gives you a ready-to-send message for your IT admin. See the admin approval guide.",
      link: { text: "See the admin approval guide", href: "/guides/outlook-admin-approval" },
    },
    {
      q: "Will it send email without me?",
      a: "No. MiniBrief drafts replies for you to review, and nothing is sent until you press Send. If a draft needs a detail it couldn't know, it leaves a [[fill: …]] marker and won't send until you fill it in.",
    },
    {
      q: "Do I need my own AI key?",
      a: "No. The AI is built in. There is no key to manage and no separate AI bill.",
    },
    {
      q: "Does it warn me about phishing?",
      a: "Yes. MiniBrief gives each incoming message a risk rating and checks links and attachments before you open the message, in Gmail and Outlook. High-risk mail is flagged before you act on it. See the phishing guide.",
      link: { text: "See the phishing guide", href: "/guides/spot-phishing-in-gmail-and-outlook" },
    },
  ] satisfies readonly FaqItem[],
} as const;
