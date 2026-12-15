import { NextResponse } from "next/server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a JSON body." }, { status: 400 });
  }

  const email =
    typeof body === "object" && body !== null && "email" in body
      ? String((body as { email: unknown }).email ?? "").trim()
      : "";

  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: "Enter a valid work email." },
      { status: 422 }
    );
  }

  // Forward the email to your CRM or mailing list here, for example Resend.
  console.log(`[waitlist] ${email}`);

  return NextResponse.json({ ok: true }, { status: 201 });
}
