import { Separator } from "@heroui/react";
import Company from "./_components/company/company";
import Hero from "./_components/hero/hero";
import Nav from "./_components/nav/nav";
import Services from "./_components/services/services";
import { FAQ } from "./_components/faq/faq";
import Footer from "./_components/footer/footer";
import CTA from "./_components/cta/cta";
import Contact from "./_components/contact/contact";
import EmailTemplate from "./_components/contact/email-template";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <EmailTemplate name={""} email={""} phone={""} message={""} />
        <Company />
        <Separator />
        <Services />
        <Separator />
        <Contact />
        <Separator />
        <FAQ />
        <Separator />
        <CTA />
        <Separator />
      </main>
      <Footer />
    </>
  );
}
