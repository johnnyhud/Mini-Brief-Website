import type { Segment } from "../../lib/segments.ts";

export const segment: Segment = {
  slug: "print-and-apparel-shops",
  name: "Print and apparel shops",
  title: "MiniBrief for print and apparel shops",
  description:
    "Keep quote requests, artwork approvals and supplier emails from getting buried. One brief across Gmail and Outlook, with reply drafts you review.",
  intro:
    "Quote requests, artwork approvals and supplier confirmations all land in the same inbox. MiniBrief puts what needs a reply at the top of your brief. MiniBrief CRM for print and apparel shops is coming soon, and you can request a walkthrough on the homepage.",
  pains: [
    {
      pain: "Quote requests buried under newer mail",
      body: "The morning brief email leads with \"Needs you today\", so a quote request that needs a reply is in front of you at the start of the day. MiniBrief drafts replies for you to review, and nothing is sent until you press Send. If a draft needs a detail it couldn't know, it leaves a [[fill: …]] marker and won't send until you fill it in.",
    },
    {
      pain: "Artwork approvals that go quiet",
      body: "MiniBrief finds promises in your email, both ways, and lists them in Open Loops as \"I owe\" and \"Owed to me\". The proof you said you'd send and the sign-off a customer said they'd get back to you with both stay visible.",
    },
    {
      pain: "Supplier confirmations lost in the pile",
      body: "Add the suppliers you can't miss to Never miss and they're pinned to the top of your brief. If MiniBrief puts an email in the wrong place, correct it in one tap and it learns that sender for next time. Connect Gmail and Outlook side by side and it builds one brief across every mailbox.",
    },
    {
      pain: "Order follow-ups that slip",
      body: "MiniBrief shows who is waiting on your reply, so an order question doesn't sit unanswered. Snooze an open loop that can wait. Done, snooze and due dates sync across your devices, at the front desk or out on the floor.",
    },
  ],
  guides: ["morning-brief-email", "see-what-you-promised-in-email", "one-daily-brief-for-gmail-and-outlook"],
};
