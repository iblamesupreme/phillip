import { Separator } from "@heroui/react";
import Company from "./_components/company/company";
import Hero from "./_components/hero/hero";
import Nav from "./_components/nav/nav";
import Services from "./_components/services/services";
import { FAQ } from "./_components/faq/faq";
import Footer from "./_components/footer/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Company />
      <Separator />
      <Services />
      <Separator />
      <FAQ />
      <Separator />
      <Footer />
    </>
  );
}
