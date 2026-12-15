import { ArrowUpRight } from "lucide-react";
import { Container, Cross, SectionLabel } from "./ui";

const facts = [
  { label: "Discipline", value: "SaaS builder, product engineer" },
  { label: "Focus", value: "Project intelligence" },
  { label: "Stack", value: "Next.js, TypeScript, Tailwind CSS" },
];

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex justify-between gap-6 border-b border-line py-1">
      <dt className="inline-flex h-11 items-center font-mono text-[11px] text-faint">
        {label}
      </dt>
      <dd className="inline-flex h-11 items-center text-right text-sm">
        {children}
      </dd>
    </div>
  );
}

export function Maker() {
  return (
    <section id="maker" aria-labelledby="maker-title" className="border-b border-line">
      <Container framed className="py-24 sm:py-32 lg:py-40">
        <Cross className="-left-[5px] -top-[5px]" />
        <Cross className="-right-[5px] -top-[5px]" />
        <SectionLabel index="08" label="Meet the maker" meta="Who builds Opsync" />

        <h2 id="maker-title" className="h2 mt-12">
          Muhammad Tanveer <span className="serif-i">Abbas.</span>
        </h2>

        <dl className="mt-12 grid border-t border-line md:grid-cols-2 md:gap-x-16">
          {facts.map((fact) => (
            <Row key={fact.label} label={fact.label}>
              {fact.value}
            </Row>
          ))}
          <Row label="Contact">
            <a
              href="mailto:hello@opsync.example"
              className="inline-flex h-11 items-center underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
            >
              hello@opsync.example
            </a>
          </Row>
          <Row label="Elsewhere">
            <a
              href="https://github.com/MuhammadTanveerAbbas/opsync"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-11 items-center gap-1 transition-colors hover:text-muted"
            >
              GitHub
              <ArrowUpRight
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Row>
          <Row label="Live site">
            <a
              href="https://opsync-io.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-11 items-center gap-1 break-all transition-colors hover:text-muted"
            >
              opsync-io.vercel.app
              <ArrowUpRight
                className="size-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Row>
          <Row label="Portfolio">
            <a
              href="https://tanveer-v2-portfolio.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-11 items-center gap-1 break-all transition-colors hover:text-muted"
            >
              tanveer-v2-portfolio.vercel.app
              <ArrowUpRight
                className="size-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Row>
        </dl>
      </Container>
    </section>
  );
}
