"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container, SectionLabel, SyncMark } from "./ui";

type Status = "idle" | "sending" | "error" | "done";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Close() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();

    if (!EMAIL.test(value)) {
      setStatus("error");
      setError("Enter a valid work email, like you@company.com.");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("done");
    } catch {
      setStatus("error");
      setError(
        "Something went wrong. Try again, or write to hello@opsync.example."
      );
    }
  }

  return (
    <section
      id="start"
      aria-labelledby="start-title"
      className="on-night border-b border-night-line bg-night text-night-ink"
    >
      <Container className="border-x border-night-line py-24 sm:py-32">
        <SectionLabel
          dark
          index="11"
          label="Get started"
          meta="Request access"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="start-title" className="h2">
              Ready to get <span className="serif-i">in sync?</span>
            </h2>
            <p className="mt-5 max-w-[38ch] text-[15px] leading-relaxed text-night-muted">
              Tell us where to reach you. We open access in small groups so
              every team gets a real setup, not a demo.
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            {status === "done" ? (
              <div role="status" className="border border-night-line p-6 sm:p-8">
                <SyncMark className="size-6" />
                <p className="mt-6 text-2xl font-medium">
                  You&apos;re on the list.
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-night-muted">
                  We&apos;ll reply from hello@opsync.example when access opens
                  for your team.
                </p>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit}>
                <label
                  htmlFor="email"
                  className="font-mono text-[11px] text-night-muted"
                >
                  Work email
                </label>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    aria-invalid={status === "error" ? true : undefined}
                    aria-describedby={status === "error" ? "email-error" : undefined}
                    className="h-12 w-full rounded-none border-b border-night-line bg-transparent text-[15px] text-night-ink outline-offset-4 placeholder:text-night-muted focus:border-night-ink"
                  />
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn btn-light h-12 shrink-0 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {status === "sending" ? "Sending..." : "Request access"}
                    <ArrowUpRight className="size-[15px]" aria-hidden="true" />
                  </button>
                </div>
                {status === "error" ? (
                  <p
                    id="email-error"
                    role="alert"
                    className="mt-3 text-[13px] leading-relaxed text-danger-dark"
                  >
                    {error}
                  </p>
                ) : null}
                <p className="mt-4 font-mono text-[11px] text-night-muted">
                  One email. No noise.
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
