import { Container, Cross, SectionLabel } from "./ui";

export function Name() {
  return (
    <section id="name" aria-labelledby="name-title" className="border-b border-line">
      <Container framed className="py-24 sm:py-32 lg:py-40">
        <Cross className="-left-[5px] -top-[5px]" />
        <Cross className="-right-[5px] -top-[5px]" />
        <SectionLabel index="09" label="The name" meta="Ops plus Sync" />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <h2 id="name-title" className="h2 lg:col-span-8">
            Two words, <span className="serif-i">one habit.</span>
          </h2>
          <p className="max-w-[36ch] self-end text-[15px] leading-relaxed text-muted lg:col-span-4">
            The name is the product: the work, and the shared picture of it,
            kept together.
          </p>
        </div>

        <div className="mt-14 border border-line sm:mt-20">
          <div className="grid md:grid-cols-2">
            <div className="border-b border-line p-6 sm:p-10 md:border-b-0 md:border-r">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[11px] text-faint">
                  01 / Ops
                </span>
                <span className="font-mono text-[11px] text-faint">
                  The work
                </span>
              </div>
              <p className="mt-10 text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.85] tracking-[-0.05em] sm:mt-16">
                Ops
              </p>
              <p className="mt-8 max-w-[36ch] text-[15px] leading-relaxed text-muted">
                Plans, owners, states and decisions, kept where the work
                actually happens.
              </p>
            </div>

            <div className="p-6 sm:p-10">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[11px] text-faint">
                  02 / Sync
                </span>
                <span className="font-mono text-[11px] text-faint">
                  The picture
                </span>
              </div>
              <p className="serif-i mt-10 text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.85] sm:mt-16">
                Sync
              </p>
              <p className="mt-8 max-w-[36ch] text-[15px] leading-relaxed text-muted">
                One current view of that work, shared by everyone who needs
                it, updated without asking.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-line px-6 py-4 font-mono text-[11px] text-faint sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <span>Ops + Sync = Opsync</span>
            <span>Operations, in sync.</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
