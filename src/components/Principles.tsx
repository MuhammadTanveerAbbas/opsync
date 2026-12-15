import { Container, Cross, SectionLabel } from "./ui";

const principles = [
  {
    index: "01",
    lead: "One picture,",
    turn: "not five.",
    body: "A team that sees the same current view argues less and decides faster. Opsync replaces the stack of dashboards with one honest surface.",
  },
  {
    index: "02",
    lead: "Calm beats",
    turn: "busy.",
    body: "No badges begging for attention, no colour for its own sake. Signal only: what moved, what is stuck, what needs a person.",
  },
  {
    index: "03",
    lead: "Async by",
    turn: "default.",
    body: "Updates travel on their own. A meeting should be a choice, never the only way to find out where things stand.",
  },
  {
    index: "04",
    lead: "Reasons stay",
    turn: "attached.",
    body: "Every decision keeps its context. Weeks later, the why is still there, in the same thread as the what.",
  },
];

export function Principles() {
  return (
    <section
      id="principles"
      aria-labelledby="principles-title"
      className="border-b border-line"
    >
      <Container framed className="py-24 sm:py-32 lg:py-40">
        <Cross className="-left-[5px] -top-[5px]" />
        <Cross className="-right-[5px] -top-[5px]" />
        <SectionLabel index="07" label="Principles" meta="How we build" />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 id="principles-title" className="h2">
              The rules we <span className="serif-i">keep.</span>
            </h2>
            <p className="mt-5 max-w-[32ch] text-[15px] leading-relaxed text-muted">
              Four habits shape every decision in the product, from the first
              screen to the smallest label.
            </p>
          </div>

          <div className="border-t border-line lg:col-span-7 lg:col-start-6">
            {principles.map((principle) => (
              <article
                key={principle.index}
                className="grid gap-4 border-b border-line py-7 sm:py-8 md:grid-cols-[auto_1fr] md:gap-x-8"
              >
                <span className="font-mono text-[11px] leading-none text-faint md:pt-3">
                  {principle.index}
                </span>
                <div>
                  <h3 className="text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.04] tracking-[-0.03em]">
                    {principle.lead}{" "}
                    <span className="serif-i">{principle.turn}</span>
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-muted">
                    {principle.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
