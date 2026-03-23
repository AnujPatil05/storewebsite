import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ProductHighlights from "@/components/sections/ProductHighlights";
import TechnicalAdvantages from "@/components/sections/TechnicalAdvantages";
import ProcessFlow from "@/components/sections/ProcessFlow";
import IndustriesGrid from "@/components/sections/IndustriesGrid";
import ContactCTA from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ProductHighlights />
      <TechnicalAdvantages />
      <ProcessFlow />
      <IndustriesGrid />
      <ContactCTA />
    </>
  );
}
