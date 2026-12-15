import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  framed = false,
}: {
  children: React.ReactNode;
  className?: string;
  framed?: boolean;
}) {
  return (
    <div
      className={cn(
        "container-x relative overflow-x-clip",
        framed && "border-x border-line",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Cross({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-10 block size-[9px]",
        className
      )}
    >
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-line-strong" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-line-strong" />
    </span>
  );
}

export function SectionLabel({
  index,
  label,
  meta,
  dark = false,
}: {
  index: string;
  label: string;
  meta?: string;
  dark?: boolean;
}) {
  return (
    <div className="flex items-baseline gap-4">
      <span
        className={cn(
          "font-mono text-[11px] leading-none",
          dark ? "text-night-muted" : "text-faint"
        )}
      >
        {index}
      </span>
      <span
        className={cn(
          "font-mono text-[11px] leading-none tracking-[-0.02em]",
          dark ? "text-night-ink" : "text-ink"
        )}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={cn("h-px flex-1", dark ? "bg-night-line" : "bg-line")}
      />
      {meta ? (
        <span
          className={cn(
            "hidden font-mono text-[11px] leading-none sm:block",
            dark ? "text-night-muted" : "text-faint"
          )}
        >
          {meta}
        </span>
      ) : null}
    </div>
  );
}

export function SyncMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M24 6 42 24 24 42 6 24Z"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M24 15 33 24 24 33 15 24Z"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx="24" cy="24" r="2" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <SyncMark className={cn("size-[18px]", markClassName)} />
      <span className="text-[15px] font-medium tracking-[-0.01em]">Opsync</span>
    </span>
  );
}
