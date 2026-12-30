import { BrowserRouter, Route, Routes } from "react-router-dom";

import ScrollManager from "./components/ScrollManager";
import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import AdminPage from "./pages/AdminPage";
import DentalHygiene from "./pages/DentalHygiene";
import Navbar from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";
import CompositeFillings from "./pages/CompositeFillings";
import DoctorProfile from "./pages/DoctorProfile";
import DoctorSarah from "./pages/DoctorSarah";
import DoctorJames from "./pages/DoctorJames";
import DoctorEmma from "./pages/DoctorEmma";
import DentalCrowns from "./pages/DentalCrowns";
import DentalBridges from "./pages/DentalBridges";
import Braces from "./pages/Braces";
import TeethWhitening from "./pages/TeethWhitening";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollManager />

      {/* Navbar */}
      <Navbar />

      {/* Page Content */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/dental-hygiene" element={<DentalHygiene />} />
        <Route path="/services/composite-fillings" element={<CompositeFillings />} />
        <Route path="/services/dental-crowns" element={<DentalCrowns />} />
        <Route path="/services/dental-bridges" element={<DentalBridges />} />
        <Route path="/services/braces" element={<Braces />} />
        <Route path="/services/teeth-whitening" element={<TeethWhitening />} />
        <Route path="/team/dr-robert-chen" element={<DoctorProfile />} />
        <Route path="/team/dr-sarah-miller" element={<DoctorSarah />} />
        <Route path="/team/dr-james-wilson" element={<DoctorJames />} />
        <Route path="/team/emma-thompson" element={<DoctorEmma />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Home />} />
      </Routes>

      {/* Footer */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;