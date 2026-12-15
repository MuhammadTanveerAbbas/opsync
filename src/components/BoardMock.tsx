import { cn } from "@/lib/utils";
import { SyncMark } from "./ui";

const columns = [
  {
    name: "Now",
    cards: [
      { title: "Launch page v2", tag: "Design", owner: "AT", meta: "Due Fri" },
      { title: "Waitlist flow", tag: "Build", owner: "MK", meta: "Due Mon" },
    ],
  },
  {
    name: "Next",
    cards: [
      { title: "Pricing experiment", tag: "Growth", owner: "SR", meta: "Due Wed" },
      { title: "Mobile nav", tag: "Design", owner: "AT", meta: "Due Thu" },
    ],
  },
  {
    name: "Shipped",
    cards: [
      { title: "Brand refresh", tag: "Brand", owner: "MK", meta: "Done" },
      { title: "Onboarding email", tag: "Lifecycle", owner: "SR", meta: "Done" },
    ],
  },
];

export function BoardMock({ className }: { className?: string }) {
  return (
    <div className={cn("card overflow-hidden", className)}>
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <SyncMark className="size-3.5 text-ink" />
          <span className="font-mono text-[11px] tracking-[0.02em]">Opsync</span>
          <span className="font-mono text-[11px] text-faint">/ Launch</span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted">
          <span aria-hidden="true" className="inline-block size-1.5 bg-ink" />
          Live
        </span>
      </div>

      <div className="flex items-center gap-6 border-b border-line px-4 font-mono text-[10px] text-muted">
        <span className="border-b border-ink py-2.5 text-ink">Board</span>
        <span className="py-2.5">Timeline</span>
        <span className="py-2.5">Log</span>
      </div>

      <div className="grid gap-4 p-4 sm:grid-cols-3">
        {columns.map((column, columnIndex) => (
          <div
            key={column.name}
            className={cn(
              "flex flex-col gap-2",
              columnIndex > 0 && "hidden sm:flex"
            )}
          >
            <div className="flex items-center justify-between pb-1">
              <span className="font-mono text-[10px] text-muted">
                {column.name}
              </span>
              <span className="font-mono text-[10px] text-faint">
                {column.cards.length}
              </span>
            </div>
            {column.cards.map((card) => (
              <div key={card.title} className="border border-line bg-paper p-2.5">
                <p className="text-[12px] font-medium leading-snug">
                  {card.title}
                </p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="border border-line px-1.5 py-0.5 font-mono text-[9px] text-muted">
                    {card.tag}
                  </span>
                  <span className="flex size-4 items-center justify-center rounded-full border border-line-strong font-mono text-[8px] text-muted">
                    {card.owner}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[9px] text-faint">
                  <span>{card.meta}</span>
                  <span aria-hidden="true">···</span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 border-t border-line bg-[#f4f4f6] px-4 py-2.5 font-mono text-[10px] text-muted">
        <span className="text-faint">09:41</span>
        <span>AT moved &ldquo;Launch page v2&rdquo; to Now</span>
      </div>
    </div>
  );
}
