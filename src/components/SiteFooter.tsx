import { ArrowUpRight } from "lucide-react";
import { Container, Wordmark } from "./ui";

const index = [
  { href: "#platform", label: "Platform" },
  { href: "#principles", label: "Principles" },
  { href: "#maker", label: "Maker" },
  { href: "#faq", label: "FAQ" },
];

export function SiteFooter() {
  return (
    <footer className="bg-paper">
      <Container framed className="pt-16 sm:pt-20">
        <div className="grid gap-12 pb-16 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <Wordmark />
            <p className="mt-8 text-[clamp(26px,3.2vw,40px)] leading-[1.02] tracking-[-0.03em]">
              Project intelligence for teams that{" "}
              <span className="serif-i">move.</span>
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="font-mono text-[11px] text-faint">Index</p>
            <ul className="mt-1">
              {index.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex h-11 items-center text-sm text-muted transition-colors duration-200 hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] text-faint">Contact</p>
            <a
              href="mailto:hello@opsync.example"
              className="mt-1 inline-flex h-11 items-center text-sm underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
            >
              hello@opsync.example
            </a>
            <p className="mt-6 font-mono text-[11px] text-faint">Elsewhere</p>
            <a
              href="https://github.com/MuhammadTanveerAbbas/opsync"
              target="_blank"
              rel="noreferrer"
              className="group mt-1 inline-flex h-11 items-center gap-1 text-sm transition-colors hover:text-muted"
            >
              GitHub
              <ArrowUpRight
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="https://opsync-io.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-11 items-center gap-1 text-sm transition-colors hover:text-muted"
            >
              Live site
              <ArrowUpRight
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-6 font-mono text-[11px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Opsync. All rights reserved.</span>
          <a
            href="https://tanveer-v2-portfolio.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
          >
            Made By Tanveer
          </a>
        </div>
      </Container>
    </footer>
  );
}
