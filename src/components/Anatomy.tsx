import { Container, Cross, SectionLabel } from "./ui";

const views = [
  {
    index: "01",
    name: "Board",
    tag: "The view",
    body: "What is moving, at a glance. Cards by state, each with its owner, its due date and the next step attached, so a glance is a full update.",
    answers: ["What is now", "What is next", "What shipped"],
  },
  {
    index: "02",
    name: "Timeline",
    tag: "The history",
    body: "What happened, in order. Every start, slip and ship lands here on its own, without anyone writing it up afterwards.",
    answers: ["When it moved", "Where it slipped", "What shipped"],
  },
  {
    index: "03",
    name: "Log",
    tag: "The reason",
    body: "Why it happened. Decisions keep their context, so reopening a thread never means rebuilding it from chat.",
    answers: ["What changed", "Who decided", "Why it did"],
  },
];

export function Anatomy() {
  return (
    <section
      id="anatomy"
      aria-labelledby="anatomy-title"
      className="border-b border-line"
    >
      <Container framed className="py-24 sm:py-32 lg:py-40">
        <Cross className="-left-[5px] -top-[5px]" />
        <Cross className="-right-[5px] -top-[5px]" />
        <SectionLabel index="05" label="The anatomy" meta="Three readings" />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <h2 id="anatomy-title" className="h2 lg:col-span-8">
            One board, three ways to <span className="serif-i">read it.</span>
          </h2>
          <p className="max-w-[38ch] self-end text-[15px] leading-relaxed text-muted lg:col-span-4">
            The same work seen three ways: what is moving, what happened and
            why. One system, three readings, no second copy to keep in step.
          </p>
        </div>

        <div className="mt-14 border-t border-line sm:mt-20">
          {views.map((view) => (
            <article
              key={view.name}
              className="group grid gap-x-6 gap-y-3 border-b border-line py-8 sm:py-10 lg:grid-cols-12 lg:items-baseline"
            >
              <div className="flex items-baseline gap-4 lg:col-span-1">
                <span className="font-mono text-[11px] text-faint">
                  {view.index}
                </span>
                <span className="font-mono text-[11px] text-faint lg:hidden">
                  {view.tag}
                </span>
              </div>

              <h3 className="text-[clamp(2rem,4.4vw,3.25rem)] leading-none tracking-[-0.035em] lg:col-span-3">
                {view.name}
              </h3>

              <p className="max-w-[44ch] text-[15px] leading-relaxed text-muted lg:col-span-5">
                {view.body}
              </p>

              <div className="lg:col-span-3 lg:text-right">
                <span className="hidden font-mono text-[11px] text-faint lg:block">
                  {view.tag}
                </span>
                <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-muted lg:mt-3 lg:block">
                  {view.answers.map((answer) => (
                    <li key={answer}>{answer}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
