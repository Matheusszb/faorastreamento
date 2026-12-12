import { Header } from "@/components/header";
import { Awareness, Hero } from "@/components/hero";
import { LiveDemo } from "@/components/live-demo";
import { Differentials } from "@/components/differentials";
import { Plans } from "@/components/plans";
import {
  Application,
  FleetSolutions,
  HowItWorks,
} from "@/components/solutions";
import { Testimonials } from "@/components/testimonials";
import { FAQ } from "@/components/faq";
import { FinalCTA, FloatingWhatsApp, Footer } from "@/components/footer";
import { SiteEffects } from "@/components/site-effects";
import { StructuredData } from "@/components/structured-data";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <SiteEffects />
        <Hero />
        <Awareness />
        <LiveDemo />
        <Differentials />
        <Plans />
        <FleetSolutions />
        <Application />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <FinalCTA />
        <FloatingWhatsApp />
      </main>
      <Footer />
    </>
  );
}
