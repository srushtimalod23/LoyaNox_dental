
import DoctorHero from "../components/pages/team/DoctorHero";
import Education from "../components/pages/team/Education";
import Collection
 from "../components/pages/team/Collection";
import Testimonials from "../components/pages/team/Testimonials";
import SpecializedServices from "../components/pages/team/SpecializedServices";
import CTA from "../components/pages/team/CTA";



function DoctorProfile() {
  return (
    <>
   
      <DoctorHero />
        <Education />
        <Collection />
        <Testimonials />
         <SpecializedServices />
        <CTA />
        
      
    </>
  );
}

export default DoctorProfile;