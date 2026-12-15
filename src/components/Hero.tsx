import { Fragment } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container, Cross, SyncMark } from "./ui";

const headline = [
  { text: "We keep fast teams and their projects" },
  { text: "in sync.", serif: true },
];

const words = headline.flatMap((part) =>
  part.text.split(" ").map((word) => ({ word, serif: part.serif }))
);

function HeroPlot() {
  return (
    <div
      aria-hidden="true"
      className="hero-plot pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-line-strong"
    >
      <svg viewBox="0 0 720 720" className="size-full">
        {[260, 360, 460].map((side) => (
          <rect
            key={side}
            x={360 - side / 2}
            y={360 - side / 2}
            width={side}
            height={side}
            fill="none"
            stroke="currentColor"
            strokeOpacity=".6"
            transform="rotate(45 360 360)"
          />
        ))}
        {[
          [360, 35],
          [360, 685],
          [35, 360],
          [685, 360],
        ].map(([x, y]) => (
          <path
            key={`${x}-${y}`}
            d="M-4.5 0H4.5M0 -4.5V4.5"
            transform={`translate(${x} ${y})`}
            stroke="currentColor"
            strokeOpacity=".8"
            strokeWidth="1"
          />
        ))}
      </svg>
      <SyncMark className="hero-mark absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-ink/[0.045]" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-line">
      <Container framed className="overflow-hidden">
        <Cross className="-left-[5px] -top-[5px]" />
        <Cross className="-right-[5px] -top-[5px]" />
        <HeroPlot />

        <div className="relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center px-2 pb-16 pt-16 text-center sm:px-6">
          <h1 id="hero-title" className="display max-w-[19ch]">
            {words.map(({ word, serif }, index) => (
              <Fragment key={`${word}-${index}`}>
                <span
                  className={`word inline-block ${serif ? "serif-i" : ""}`}
                  style={{ animationDelay: `${0.05 + index * 0.055}s` }}
                >
                  {word}
                </span>
                {index < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h1>
          <p className="enter enter-2 mt-8 max-w-[42ch] text-[17px] leading-relaxed text-muted">
            Opsync is a project intelligence platform: one place to plan,
            track and ship the work that matters, without another status
            meeting.
          </p>
          <div className="enter enter-3 mt-10">
            <a href="#start" className="btn btn-primary h-12 px-6">
              Start free
              <ArrowUpRight className="size-[15px]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
