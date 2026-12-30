
import SarahEducation from "../components/pages/team/SarahEducation";
import SarahHero from "../components/pages/team/SarahHero";
import SarahPhilosophy from "../components/pages/team/SarahPhilosophy";
import SarahSpecializedFocus from "../components/pages/team/SarahSpecializedFocus";
import DayAtSerene from "../components/pages/team/DayAtSerene";
import PatientStories from "../components/pages/team/PatientStories";
import SarahCTA from "../components/pages/team/SarahCTA";

function DoctorSarah() {
  return (
    <>
    
      <SarahHero />
        <SarahEducation />
        <SarahPhilosophy />
        <SarahSpecializedFocus />
        <DayAtSerene />
        <PatientStories />
        <SarahCTA />
      
    </>
  );
}

export default DoctorSarah;