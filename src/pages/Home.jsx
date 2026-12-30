import About from "../components/pages/home/About";
import Appointment from "../components/pages/home/Appointment";
import BeforeAfter from "../components/pages/home/BeforeAfter";
import Blog from "../components/pages/home/Blog";
import Contact from "../components/pages/home/Contact";
import FAQ from "../components/pages/home/FAQ";
import FeatureHighlight from "../components/pages/home/FeatureHighlight";
import Hero from "../components/pages/home/Hero";
import Newsletter from "../components/pages/home/Newsletter";
import Services from "../components/pages/home/Services";
import Team from "../components/pages/home/Team";
import TreatmentCategories from "../components/pages/home/TreatmentCategories";
import TrustStats from "../components/pages/home/TrustStats";



function Home() {
  return (
    <>
      
      <Hero />
      <TrustStats />
      <TreatmentCategories />
      <Services />
      <About />
      <FeatureHighlight />
      <Team />
      <BeforeAfter />
      <Appointment />
      <Blog />
      <FAQ />
      <Contact />
      <Newsletter />
     
    </>
  );
}

export default Home;