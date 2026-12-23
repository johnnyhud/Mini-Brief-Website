import type { ReactNode } from "react";
import { crm } from "@/content/home";
import { cn } from "@/lib/utils";
import { HomeCta } from "./home-cta";

/**
 * The drawn CRM window for the home page. Sample data only: no real or
 * invented shop and customer names, and no prices.
 */

const tones = {
  blue: "bg-[#D5DEF7] text-[#2F4FC0]",
  green: "bg-[#D5E2C4] text-[#17602F]",
  amber: "bg-[#F2D9A6] text-[#74430A]",
  red: "bg-[#EFCFC3] text-[#9C1F14]",
  plain: "bg-home-band text-[#3D3524]",
} as const;

/**
 * The teaser treatment: the drawings sit under a cream frost, with one card
 * inviting a walkthrough. The drawings are decoration, so only the card is
 * exposed to assistive tech.
 */
export function FrostedPreview({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden rounded-[20px]">
      <div aria-hidden="true" className="select-none">
        {children}
      </div>
      <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#E8DFCA]/35 p-4 backdrop-blur-[5px]">
        <div className="max-w-sm rounded-2xl border border-brand-ink/10 bg-home-card px-6 py-7 text-center shadow-[0_24px_60px_-24px_rgba(7,9,26,0.4)] sm:px-9">
          <p className="mb-5 text-xl font-semibold leading-tight tracking-[-0.03em] text-brand-ink">{crm.previewTitle}</p>
          <HomeCta {...crm.walkthrough} variant="primary" />
        </div>
      </div>
    </div>
  );
}

function Tag({ tone = "plain", children }: { tone?: keyof typeof tones; children: ReactNode }) {
  return (
    <span className={cn("inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-semibold", tones[tone])}>
      {children}
    </span>
  );
}

/** Always rendered inside FrostedPreview, which hides it from assistive tech. */
function Window({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div
      className="overflow-hidden rounded-[18px] border border-brand-ink/10 bg-home-card text-[13px] text-brand-ink shadow-[0_30px_60px_-30px_rgba(11,21,51,0.28)]"
    >
      <div className="flex items-center gap-3 border-b border-brand-ink/10 bg-home-page px-4 py-2.5 text-xs text-[#475569]">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="h-2.5 w-2.5 rounded-full bg-brand-ink/15" />
          ))}
        </span>
        <span className="font-medium">{title}</span>
        <span className="ml-auto">Sample data</span>
      </div>
      {children}
    </div>
  );
}

const orders = [
  { id: "1042", job: "Spring tees, puff print", customer: "Youth baseball league", due: "Fri", rush: true, status: "Ready to print", tone: "amber" },
  { id: "1041", job: "Staff polos, left chest", customer: "Coffee roaster", due: "Mon", rush: false, status: "Ready to embroider", tone: "blue" },
  { id: "1039", job: "Crew sweatshirts", customer: "Brewery", due: "Tue", rush: false, status: "Blanks ordered", tone: "plain" },
  { id: "1036", job: "Hoodies, DTF back", customer: "Climbing gym", due: "Wed", rush: false, status: "Shipped", tone: "green" },
] as const;

export function OrdersMock() {
  return (
    <Window
      title="Orders"
    >
      <div className="grid md:grid-cols-[180px_minmax(0,1fr)]">
        <div className="hidden space-y-1 border-r border-brand-ink/10 bg-home-page p-3 text-[#475569] md:block">
          {["Inbox", "Quotes", "Orders"].map((item) => (
            <p key={item} className={cn("rounded-lg px-3 py-2", item === "Orders" && "bg-home-card font-semibold text-brand-ink")}>
              {item}
            </p>
          ))}
        </div>
        <div className="min-w-0 p-4 sm:p-6">
          <p className="text-xl font-semibold tracking-[-0.03em]">Orders</p>
          <div className="mt-3">
            {orders.map((order) => (
              <div
                key={order.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-t border-brand-ink/10 py-3 sm:grid-cols-[3rem_minmax(0,1.3fr)_minmax(0,1fr)_7rem_9.5rem]"
              >
                <span className="hidden font-semibold sm:block">{order.id}</span>
                <span className="truncate font-medium">{order.job}</span>
                <span className="hidden truncate text-[#475569] sm:block">{order.customer}</span>
                <span className="hidden items-center gap-2 text-[#475569] sm:flex">
                  Due {order.due}
                  {order.rush && <Tag tone="red">Rush</Tag>}
                </span>
                <span>
                  <Tag tone={order.tone}>{order.status}</Tag>
                </span>
                <span className="text-xs text-[#475569] sm:hidden">
                  {order.customer} · due {order.due}
                </span>
                {order.rush && (
                  <span className="justify-self-start sm:hidden">
                    <Tag tone="red">Rush</Tag>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
}
