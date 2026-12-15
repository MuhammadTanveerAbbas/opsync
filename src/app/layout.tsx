import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://opsync-io.vercel.app"),
  title: "Opsync - Project intelligence for teams that ship",
  description:
    "Opsync keeps fast teams and their projects in sync: one place to plan, track and ship the work that matters, without another status meeting.",
  icons: {
    icon: "./favicon.ico",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Opsync - Project intelligence for teams that ship",
    description:
      "One place to plan, track and ship the work that matters, without another status meeting.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Opsync - Project intelligence for teams that ship",
    description:
      "One place to plan, track and ship the work that matters, without another status meeting.",
  },
};

export const viewport: Viewport = {
  themeColor: "#fcfcfd",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
