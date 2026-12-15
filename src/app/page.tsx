import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Thesis } from "@/components/Thesis";
import { Method } from "@/components/Method";
import { Platform } from "@/components/Platform";
import { Anatomy } from "@/components/Anatomy";
import { FieldNotes } from "@/components/FieldNotes";
import { Principles } from "@/components/Principles";
import { Maker } from "@/components/Maker";
import { Name } from "@/components/Name";
import { FAQs } from "@/components/FAQs";
import { Close } from "@/components/Close";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Thesis />
        <Method />
        <Platform />
        <Anatomy />
        <FieldNotes />
        <Principles />
        <Maker />
        <Name />
        <FAQs />
        <Close />
      </main>
      <SiteFooter />
    </>
  );
}
