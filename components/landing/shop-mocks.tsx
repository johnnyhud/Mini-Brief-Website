import type { ReactNode } from "react";
import { ArrowRight, Check, Package } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Drawn product windows for the home page. Sample data only: no real or
 * invented shop and customer names, and no prices.
 */

const tones = {
  blue: "bg-[#D5DEF7] text-[#2F4FC0]",
  green: "bg-[#D5E2C4] text-[#17602F]",
  amber: "bg-[#F2D9A6] text-[#74430A]",
  red: "bg-[#EFCFC3] text-[#9C1F14]",
  plain: "bg-home-band text-[#3D3524]",
} as const;

function Tag({ tone = "plain", children }: { tone?: keyof typeof tones; children: ReactNode }) {
  return (
    <span className={cn("inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-semibold", tones[tone])}>
      {children}
    </span>
  );
}

/** One image to assistive tech: the label says what the drawing shows. */
function Window({ title, label, children }: { title: string; label: string; children: ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label}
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
      label="Sample order list in MiniBrief: four jobs with due dates, a Rush flag and a status, next to the team inbox, quotes, warehouse and shipping."
    >
      <div className="grid md:grid-cols-[180px_minmax(0,1fr)]">
        <div className="hidden space-y-1 border-r border-brand-ink/10 bg-home-page p-3 text-[#475569] md:block">
          {["Team inbox", "Quotes", "Orders", "Warehouse", "Shipping"].map((item) => (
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
          <p className="rounded-xl bg-home-band px-4 py-3 text-xs leading-relaxed text-[#475569]">
            <b className="text-brand-ink">Linked thread:</b> “Can we still get these by Friday?” is on order 1042.
          </p>
        </div>
      </div>
    </Window>
  );
}

const threads = [
  { from: "Youth baseball league", text: "Can we still get these by Friday?", tags: [["red", "Rush"], ["blue", "Order 1042"]] },
  { from: "Brewery", text: "Navy instead of black for the crew?", tags: [["plain", "Open"], ["blue", "Quote 1044"]] },
  { from: "Climbing gym", text: "Hoodies arrived, thank you!", tags: [["green", "Done"], ["blue", "Order 1036"]] },
] as const;

export function InboxMock() {
  return (
    <Window
      title="Team inbox"
      label="Sample team inbox: three customer threads with Rush, open and done labels, each linked to an order or quote, and one open thread with an assignee, a due date and a Quote this email button."
    >
      <div className="grid sm:grid-cols-2">
        <div className="border-b border-brand-ink/10 sm:border-b-0 sm:border-r">
          {threads.map((thread) => (
            <div key={thread.from} className="border-b border-brand-ink/10 px-4 py-3 last:border-b-0">
              <p className="font-semibold">{thread.from}</p>
              <p className="truncate text-[#475569]">{thread.text}</p>
              <p className="mt-1.5 flex flex-wrap gap-1.5">
                {thread.tags.map(([tone, text]) => (
                  <Tag key={text} tone={tone}>{text}</Tag>
                ))}
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 p-4">
          <p className="text-[15px] font-semibold tracking-[-0.01em]">48 staff tees for a new location</p>
          <p className="flex flex-wrap gap-1.5">
            <Tag>Assigned to you</Tag>
            <Tag>Open</Tag>
            <Tag tone="amber">Due Thu</Tag>
          </p>
          <p className="rounded-xl border border-brand-ink/10 p-3 leading-relaxed text-[#475569]">
            Hi! We need 48 black tees with our logo on the front, sizes S to 2XL. Can you send a quote?
          </p>
          <span className="mt-auto inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#3A5FDC] font-semibold text-white">
            Quote this email <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Window>
  );
}

function Tee({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <path
        d="M70 22c6 10 18 15 30 15s24-5 30-15l38 14 22 40-26 14-10-14v104H46V76L36 90 10 76l22-40z"
        fill="currentColor"
        stroke="rgba(0,0,0,.18)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M70 22c6 10 18 15 30 15s24-5 30-15" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth="3" />
      <rect x="74" y="66" width="52" height="46" rx="3" fill="none" stroke="#F0E8D5" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="100" y="93" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F0E8D5">
        YOUR ART
      </text>
    </svg>
  );
}

const sizes = [["S", 24], ["M", 36], ["L", 36], ["XL", 24], ["2XL", 12]] as const;

export function CatalogMock() {
  return (
    <Window
      title="Order line"
      label="Sample order line: a red tee with its print location marked, live stock from S&S Activewear and SanMar, quantities by size, and buttons for the quote PDF and work order."
    >
      <div className="grid gap-5 p-5 sm:grid-cols-2">
        <div className="flex items-center justify-center rounded-2xl border border-brand-ink/10 bg-home-page p-4">
          <Tee className="w-full max-w-[200px] text-[#C9402F]" />
        </div>
        <div>
          <p className="text-lg font-semibold tracking-[-0.02em]">Heavy cotton tee</p>
          <p className="text-[#475569]">Red · front, 2-color screen print</p>
          <div className="mt-4 grid grid-cols-5 gap-1 text-center text-xs text-[#475569]">
            {sizes.map(([size, count]) => (
              <span key={size}>
                {size}
                <b className="block text-sm text-brand-ink">{count}</b>
              </span>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {["S&S Activewear", "SanMar"].map((supplier) => (
              <p key={supplier} className="flex items-center justify-between gap-2 rounded-xl border border-brand-ink/10 px-3 py-2">
                <span className="font-medium">{supplier}</span>
                <Tag tone="green">Live</Tag>
              </p>
            ))}
          </div>
          <p className="mt-4 flex flex-wrap gap-2">
            <Tag tone="blue">Quote PDF</Tag>
            <Tag tone="blue">Work order</Tag>
          </p>
        </div>
      </div>
    </Window>
  );
}

const boxes = [
  { place: "Shelf A1", what: "Red tees, S to L", status: "Ready for press", tone: "green" },
  { place: "Shelf A2", what: "Red tees, XL to 2XL", status: "Received", tone: "blue" },
  { place: "Shelf B1", what: "Navy crews, M to XL", status: "Received", tone: "blue" },
  { place: "Not here yet", what: "Navy crews, S", status: "Missing", tone: "red" },
] as const;

export function BoxesMock() {
  return (
    <Window
      title="Warehouse map"
      label="Sample warehouse map: four boxes with their shelf, what is inside, and whether each is received, ready for the press or missing."
    >
      <div className="grid gap-3 p-5 sm:grid-cols-2">
        {boxes.map((box) => (
          <div
            key={box.place}
            className={cn(
              "rounded-xl border p-4",
              box.tone === "red" ? "border-dashed border-[#9C1F14]/40" : "border-brand-ink/10 bg-home-page",
            )}
          >
            <p className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-semibold">
                <Package className="h-4 w-4 text-[#3A5FDC]" />
                {box.place}
              </span>
              <Tag tone={box.tone}>{box.status}</Tag>
            </p>
            <p className="mt-2 text-[#475569]">{box.what}</p>
          </div>
        ))}
      </div>
    </Window>
  );
}

const imported = [["Customer name", "Customer"], ["Order number", "Order"], ["Due date", "Due date"]] as const;

export function ShippingMock() {
  return (
    <Window
      title="Shipping and import"
      label="Sample flow: an order moving from production to packed to shipped, above a preview of a Printavo CSV import matching each column before saving."
    >
      <div className="p-5">
        <div className="flex items-center gap-2 text-center text-xs font-semibold sm:text-[13px]">
          {["Production", "Packed", "Shipped"].map((step, index) => (
            <span
              key={step}
              className={cn(
                "flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2.5",
                index === 2 ? "bg-[#3A5FDC] text-white" : tones.green,
              )}
            >
              {index < 2 && <Check className="h-3.5 w-3.5" />}
              {step}
            </span>
          ))}
        </div>
        <div className="mt-5 rounded-xl border border-brand-ink/10 bg-home-page p-4">
          <p className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold">Printavo CSV export</span>
            <Tag tone="amber">Preview, nothing saved yet</Tag>
          </p>
          {imported.map(([from, to]) => (
            <p key={from} className="mt-3 flex items-center gap-3 border-t border-brand-ink/10 pt-3 text-[#475569]">
              <span className="flex-1">{from}</span>
              <ArrowRight className="h-4 w-4 text-[#3A5FDC]" />
              <span className="flex-1 font-medium text-brand-ink">{to}</span>
            </p>
          ))}
        </div>
      </div>
    </Window>
  );
}
