import { Container, Cross, SectionLabel } from "./ui";
import { BoardMock } from "./BoardMock";

const notes = [
  {
    title: "Every update lands in one timeline",
    body: "A card, a comment, a decision: same thread, same context. Nothing important lives only in chat.",
  },
  {
    title: "Blockers surface before they bite",
    body: "Anything stuck is marked stuck. Owners see it first, not last.",
  },
  {
    title: "Decisions keep their context",
    body: "What changed, why, and who asked. You reopen nothing twice.",
  },
];

export function Platform() {
  return (
    <section id="platform" aria-labelledby="platform-title" className="border-b border-line">
      <Container framed className="py-24 sm:py-32 lg:py-40">
        <Cross className="-left-[5px] -top-[5px]" />
        <Cross className="-right-[5px] -top-[5px]" />
        <SectionLabel index="04" label="The platform" meta="What you see" />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <h2 id="platform-title" className="h2 lg:col-span-7">
            One view that <span className="serif-i">stays true.</span>
          </h2>
          <p className="max-w-[38ch] self-end text-[15px] leading-relaxed text-muted lg:col-span-4 lg:col-start-9">
            Board, timeline and decision log in one frame. Every card carries
            its owner, its state and what happens next.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <BoardMock className="lg:col-span-8" />
          <ul className="border-t border-line lg:col-span-4">
            {notes.map((note, index) => (
              <li key={note.title} className="border-b border-line py-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] text-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[15px] font-medium">{note.title}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-muted">
                      {note.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
