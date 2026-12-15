"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Container, Cross, SectionLabel } from "./ui";
import { cn } from "@/lib/utils";

const items = [
  {
    question: "What is Opsync?",
    answer:
      "Opsync is a project intelligence platform. It keeps plans, status and decisions in one place, so a team can see what is moving and what needs attention.",
  },
  {
    question: "How does it fit our existing tools?",
    answer:
      "It sits beside your workflow instead of replacing it. Work stays where it happens, and Opsync keeps the shared picture current.",
  },
  {
    question: "Can we start with one team?",
    answer:
      "Yes. One team and one project is enough to build the habit. Expand when it sticks.",
  },
  {
    question: "Is our data secure?",
    answer:
      "Your workspace is private to your team. Access follows your roles, and nothing is shared outside your organisation.",
  },
  {
    question: "How do we get access?",
    answer:
      "Request access below with your work email. We reply with the next steps.",
  },
];

function FaqItem({
  question,
  answer,
  index,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <div className="border-b border-line">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className="text-[17px] font-medium sm:text-lg">{question}</span>
          <span
            aria-hidden="true"
            className="relative flex size-6 shrink-0 items-center justify-center"
          >
            <span className="absolute h-px w-3 bg-ink" />
            <span
              className={cn(
                "absolute h-3 w-px bg-ink transition-transform duration-200 motion-reduce:transition-none",
                open && "rotate-90"
              )}
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-[62ch] pb-6 text-[15px] leading-relaxed text-muted">
              {answer}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="border-b border-line">
      <Container framed className="py-24 sm:py-32 lg:py-40">
        <Cross className="-left-[5px] -top-[5px]" />
        <Cross className="-right-[5px] -top-[5px]" />
        <SectionLabel index="10" label="FAQ" meta="Straight answers" />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 id="faq-title" className="h2">
              Questions, <span className="serif-i">answered plainly.</span>
            </h2>
            <p className="mt-5 max-w-[32ch] text-[15px] leading-relaxed text-muted">
              Still unsure? Write to{" "}
              <a
                href="mailto:hello@opsync.example"
                className="whitespace-nowrap text-ink underline decoration-line-strong underline-offset-4"
              >
                hello@opsync.example
              </a>
              .
            </p>
          </div>
          <div className="border-t border-line lg:col-span-7 lg:col-start-6">
            {items.map((item, index) => (
              <FaqItem
                key={item.question}
                index={index}
                question={item.question}
                answer={item.answer}
                open={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
