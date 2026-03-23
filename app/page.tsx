import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ClientProof from "@/components/sections/ClientProof";
import ProductHighlights from "@/components/sections/ProductHighlights";
import SavingsCalculator from "@/components/sections/SavingsCalculator";
import TechnicalAdvantages from "@/components/sections/TechnicalAdvantages";
import ProcessFlow from "@/components/sections/ProcessFlow";
import QuickInquiry from "@/components/sections/QuickInquiry";
import IndustriesGrid from "@/components/sections/IndustriesGrid";
import ContactCTA from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <ClientProof />
      <ProductHighlights />
      <SavingsCalculator />
      <TechnicalAdvantages />
      <ProcessFlow />
      <QuickInquiry />
      <IndustriesGrid />
      <ContactCTA />
    </main>
  );
}
