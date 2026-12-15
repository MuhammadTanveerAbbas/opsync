"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Container, Wordmark } from "./ui";

const links = [
  { href: "#platform", label: "Platform" },
  { href: "#principles", label: "Principles" },
  { href: "#maker", label: "Maker" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <Container framed>
        <nav
          aria-label="Primary"
          className="flex h-16 items-center justify-between gap-6"
        >
          <a
            href="#top"
            aria-label="Opsync home"
            className="inline-flex h-11 items-center"
          >
            <Wordmark />
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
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
          <div className="flex items-center gap-1">
            <a
              href="#start"
              className="btn btn-primary hidden h-11 px-4 md:inline-flex"
            >
              Start free
              <ArrowUpRight className="size-[14px]" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-11 items-center justify-center md:hidden"
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
        <div
          id="mobile-menu"
          hidden={!open}
          className="border-t border-line pb-4 md:hidden"
        >
          <ul className="py-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center text-[15px] text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#start"
            onClick={() => setOpen(false)}
            className="btn btn-primary w-full"
          >
            Start free
            <ArrowUpRight className="size-[14px]" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </header>
  );
}
