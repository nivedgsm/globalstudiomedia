import type { Metadata } from "next";
// import Hero from "./components/Hero";
import WhatWeDo from "./components/WhatWeDo";
import Services from "./components/Services";
import WhyShortForm from "./components/WhyShortForm";
import Process from "./components/Process";
import WhoItsFor from "./components/WhoItsFor";
// import CTA from "./components/CTA";
import ClientWork from "./components/ClientWork";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import Hero from "./components/Hero2"


export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main className="bg-black text-white">
      {/* <Hero /> */}
      <Hero />
      <Services />
      <WhyShortForm />
      <WhatWeDo />
      <Process />
      <WhoItsFor />
      <ClientWork />
      <Testimonials />
      {/* <CTA /> */}
      <Footer />
    </main>
  );
}
