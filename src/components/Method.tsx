import { ArrowUpRight } from "lucide-react";
import { Container, Cross, SectionLabel, SyncMark } from "./ui";

const ways = [
  {
    index: "01",
    title: "Plan",
    body: "Shape work into outcomes. Every project gets one owner, one status and one next step, so nothing quietly drifts.",
    points: ["Outcome first", "One owner", "A next step, always"],
  },
  {
    index: "02",
    title: "Track",
    body: "Updates flow in from where the work happens. Opsync turns them into a current picture, not another report to write.",
    points: ["Live status", "Blockers first", "A decision log"],
  },
];

export function Method() {
  return (
    <section id="method" aria-labelledby="method-title" className="border-b border-line">
      <Container framed className="py-24 sm:py-32 lg:py-40">
        <Cross className="-left-[5px] -top-[5px]" />
        <Cross className="-right-[5px] -top-[5px]" />
        <SectionLabel index="03" label="The method" meta="How it works" />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <h2 id="method-title" className="h2 lg:col-span-8">
            Two habits that keep the picture{" "}
            <span className="serif-i">honest.</span>
          </h2>
          <p className="max-w-[36ch] self-end text-[15px] leading-relaxed text-muted lg:col-span-4">
            Capture the work once. Keep it current without asking. Everything
            else follows from those two habits.
          </p>
        </div>

        <div className="hair-grid mt-14 md:grid-cols-2">
          {ways.map((way) => (
            <article
              key={way.title}
              className="hair-cell flex flex-col gap-8 sm:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-faint">
                  {way.index}
                </span>
                <SyncMark className="size-4 text-line-strong" />
              </div>
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.02em]">
                  {way.title}
                </h3>
                <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-muted">
                  {way.body}
                </p>
              </div>
              <ul className="mt-auto border-t border-line pt-2 font-mono text-[11px] text-muted">
                {way.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center justify-between border-b border-line py-2.5 last:border-b-0"
                  >
                    <span>{point}</span>
                    <span aria-hidden="true" className="text-faint">
                      +
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <a href="#start" className="btn btn-primary">
            Start free
            <ArrowUpRight className="size-[15px]" aria-hidden="true" />
          </a>
          <p className="font-mono text-[11px] text-faint">
            Start with one team and one project.
          </p>
        </div>
      </Container>
    </section>
  );
}
