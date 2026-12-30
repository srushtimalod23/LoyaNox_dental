import BridgeHero from "../components/pages/services/dentalBridges/BridgeHero";
import BridgeOverview from "../components/pages/services/dentalBridges/BridgeOverview";
import BridgeBenefits from "../components/pages/services/dentalBridges/BridgeBenefits";
import BridgeProcess from "../components/pages/services/dentalBridges/BridgeProcess";
import BridgePricing from "../components/pages/services/dentalBridges/BridgePricing";
import BridgeTestimonial from "../components/pages/services/dentalBridges/BridgeTestimonial";
import BridgeFAQ from "../components/pages/services/dentalBridges/BridgeFAQ";
import BridgeCTA from "../components/pages/services/dentalBridges/BridgeCTA";



function DentalBridges() {
  return (
    <>
      <BridgeHero />
        <BridgeOverview />
        <BridgeBenefits />
         <BridgeProcess />
         <BridgePricing />
         <BridgeTestimonial />
         <BridgeFAQ />
         <BridgeCTA />
    </>
  );
}

export default DentalBridges;