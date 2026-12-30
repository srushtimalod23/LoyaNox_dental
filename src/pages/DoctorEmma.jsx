import HeroEmma from "../components/pages/team/HeroEmma";
import AcademicEmma from "../components/pages/team/AcademicEmma";
import ClinicalEmma from "../components/pages/team/ClinicalEmma";
import SpecializedFocus from "../components/pages/team/SpecializedFocus";
import DayWithEmma from "../components/pages/team/DayWithEmma";
import PatientPerspectives from "../components/pages/team/PatientPerspectives";
import EmmaAction from "../components/pages/team/EmmaAction";


function DoctorEmma() {
  return (
    <>
      <HeroEmma />
      <AcademicEmma />
      <ClinicalEmma />
        <SpecializedFocus />
        <DayWithEmma />
        <PatientPerspectives />
        <EmmaAction />
    </>
  );
}

export default DoctorEmma;