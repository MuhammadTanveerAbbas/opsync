import { Container, Cross, SectionLabel } from "./ui";

const notes = [
  {
    label: "Status",
    word: "Quieter.",
    body: "Status stops being a meeting. The board is the update, and it is already current.",
    signals: ["One timeline", "No status pings"],
  },
  {
    label: "Blockers",
    word: "Earlier.",
    body: "Blocked work shows up before it bites. The owner sees it first, not last.",
    signals: ["Flagged first", "Owner notified"],
  },
  {
    label: "Decisions",
    word: "Clearer.",
    body: "Every decision keeps its reason. Nothing gets relitigated from memory.",
    signals: ["Reason attached", "Never relitigated"],
  },
];

export function FieldNotes() {
  return (
    <section
      id="field-notes"
      aria-labelledby="field-notes-title"
      className="border-b border-line"
    >
      <Container framed className="py-24 sm:py-32 lg:py-40">
        <Cross className="-left-[5px] -top-[5px]" />
        <Cross className="-right-[5px] -top-[5px]" />
        <SectionLabel index="06" label="Field notes" meta="What changes" />

        <h2 id="field-notes-title" className="h2 mt-12 max-w-[22ch]">
          Less chasing. <span className="serif-i">More shipping.</span>
        </h2>

        <div className="hair-grid mt-14 md:grid-cols-3">
          {notes.map((note, index) => (
            <article
              key={note.word}
              className="hair-cell flex flex-col gap-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-faint">
                  {note.label}
                </span>
                <span className="font-mono text-[11px] text-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <p className="font-serif text-[40px] italic leading-none tracking-[-0.02em]">
                  {note.word}
                </p>
                <p className="mt-4 max-w-[30ch] text-[15px] leading-relaxed text-muted">
                  {note.body}
                </p>
              </div>
              <div className="mt-auto">
                <p className="font-mono text-[11px] text-faint">Signals</p>
                <ul className="mt-2 border-t border-line font-mono text-[11px] text-muted">
                  {note.signals.map((signal) => (
                    <li
                      key={signal}
                      className="flex items-center justify-between border-b border-line py-2 last:border-b-0"
                    >
                      <span>{signal}</span>
                      <span aria-hidden="true" className="text-faint">
                        +
                      </span>
                    </li>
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
