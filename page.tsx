import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { OurWork } from "@/components/sections/OurWork";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { Contact } from "@/components/sections/Contact";
import { CtaBanner } from "@/components/sections/CtaBanner";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <CtaBanner />
        <Process />
        <Testimonials />
        <OurWork />
        <ServiceAreas />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
