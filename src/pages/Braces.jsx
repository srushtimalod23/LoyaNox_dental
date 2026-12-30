import BracesHero from "../components/pages/services/braces/BracesHero"
import BracesTreatments from "../components/pages/services/braces/BracesTreatments";
import BracesJourney from "../components/pages/services/braces/BracesJourney";
import BracesTechnology from "../components/pages/services/braces/BracesTechnology";
import BracesTestimonials from "../components/pages/services/braces/BracesTestimonials";
import BracesPricing from "../components/pages/services/braces/BracesPricing";
import BracesFAQ from "../components/pages/services/braces/BracesFAQ";
import BracesCTA from "../components/pages/services/braces/BracesCTA";


function Braces() {
  return (
    <div>
      <BracesHero />
      <BracesTreatments />
        <BracesJourney />
        <BracesTechnology />
        <BracesTestimonials />
        <BracesPricing />
        <BracesFAQ />
        <BracesCTA />
    </div>
  )
}



export default Braces
