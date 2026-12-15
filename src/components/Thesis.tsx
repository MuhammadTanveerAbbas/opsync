import { Container, Cross, SectionLabel } from "./ui";

const cards = [
  {
    title: "Context is scattered",
    body: "Work lives in chats, docs, tickets and someone's memory. Every status update turns into a small research project.",
  },
  {
    title: "Status goes stale",
    body: "By the time a report is written, it is already out of date. Decisions wait on numbers nobody fully trusts.",
  },
  {
    title: "Momentum leaks",
    body: "Blocked work hides in the details. Teams find out late, and the deadline moves instead of the work.",
  },
];

export function Thesis() {
  return (
    <section id="thesis" aria-labelledby="thesis-title" className="border-b border-line">
      <Container framed className="py-24 sm:py-32 lg:py-40">
        <Cross className="-left-[5px] -top-[5px]" />
        <Cross className="-right-[5px] -top-[5px]" />
        <SectionLabel index="02" label="Our thesis" meta="Why Opsync" />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <h2 id="thesis-title" className="h2 lg:col-span-8">
            Most teams don&apos;t need more tools. They need{" "}
            <span className="serif-i">a truer picture.</span>
          </h2>
          <p className="max-w-[40ch] self-end text-[15px] leading-relaxed text-muted lg:col-span-4">
            More software rarely fixes a coordination problem. A team that sees
            the same, current picture makes better calls with the tools it
            already has.
          </p>
        </div>

        <div className="hair-grid mt-14 sm:mt-20 md:grid-cols-3">
          {cards.map((card, index) => (
            <article
              key={card.title}
              className="hair-cell flex min-h-[260px] flex-col justify-between gap-12"
            >
              <span className="font-mono text-[11px] text-faint">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="h3">{card.title}</h3>
                <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-muted">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
