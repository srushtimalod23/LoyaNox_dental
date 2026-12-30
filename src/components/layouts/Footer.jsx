import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { MapPin, Phone, Mail, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const legalContent = {
  "Privacy Policy":
    "Lumina Dental Care respects your privacy and protects any personal information submitted through our appointment and contact forms. Information is used strictly to schedule visits, respond to inquiries, and improve patient care. We never sell or share your personal details with third parties for marketing.",
  "Terms of Service":
    "Appointment requests submitted online are confirmed by our front-desk team by phone or email. Please notify us at least 24 hours in advance if you need to reschedule or cancel a visit. Treatment pricing displayed on the site reflects starting estimates pending a clinical evaluation.",
  "Patient Rights":
    "Every patient has the right to compassionate, respectful care, clear explanations of diagnosis and treatment options, transparent cost estimates prior to procedures, and confidential handling of medical records.",
  "Cookie Policy":
    "We use minimal browser storage solely to enhance site experience, such as preserving appointment request confirmations locally on your device. No invasive third-party advertising trackers are used on this website.",
};

function Footer() {
  const [activeLegal, setActiveLegal] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const goToSection = (sectionId) => {
    if (location.pathname === "/") {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <>
      <footer className="bg-slate-100 pt-20">
        <div className="mx-auto max-w-7xl grid gap-12 px-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Link to="/#home" className="inline-block text-3xl font-bold text-teal-700">
              Lumina Dental
            </Link>

            <p className="leading-7 text-slate-600">
              Leading the way in dental innovation and patient care
              excellence for over two decades.
            </p>

            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Lumina Dental on Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-600 text-white transition hover:bg-teal-700 hover:scale-110"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Lumina Dental on Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-600 text-white transition hover:bg-teal-700 hover:scale-110"
              >
                <FaInstagram />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Lumina Dental on LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-600 text-white transition hover:bg-teal-700 hover:scale-110"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-6 font-bold uppercase tracking-widest text-slate-900">
              Quick Links
            </h3>

            <ul className="space-y-4 text-slate-600">
              <li>
                <Link to="/services" className="transition hover:text-teal-700">
                  Treatments
                </Link>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => goToSection("about")}
                  className="cursor-pointer transition hover:text-teal-700"
                >
                  About Us
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => goToSection("team")}
                  className="cursor-pointer transition hover:text-teal-700"
                >
                  Our Team
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => goToSection("blog")}
                  className="cursor-pointer transition hover:text-teal-700"
                >
                  Blog
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-6 font-bold uppercase tracking-widest text-slate-900">
              Contact
            </h3>

            <ul className="space-y-5 text-slate-600">
              <li className="flex gap-3">
                <MapPin size={20} className="mt-1 shrink-0 text-teal-700" />
                <span>
                  123 Clinical Way
                  <br />
                  Suite 400
                </span>
              </li>

              <li>
                <a
                  href="tel:+15550123456"
                  className="flex items-center gap-3 transition hover:text-teal-700"
                >
                  <Phone size={20} className="shrink-0 text-teal-700" />
                  <span>+1 (555) 012-3456</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:hello@luminadental.com"
                  className="flex items-center gap-3 transition hover:text-teal-700"
                >
                  <Mail size={20} className="shrink-0 text-teal-700" />
                  <span>hello@luminadental.com</span>
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-6 font-bold uppercase tracking-widest text-slate-900">
              Legal
            </h3>

            <ul className="space-y-4 text-slate-600">
              {Object.keys(legalContent).map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => setActiveLegal(label)}
                    className="cursor-pointer transition hover:text-teal-700"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom */}
        <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-slate-300 px-6 py-8 text-sm text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} Lumina Dental Care. All Rights Reserved.
          </p>

          <div className="flex gap-8">
            <span>Designed for Excellence</span>
            <span>Clinical Precision</span>
            <Link to="/admin" className="transition hover:text-teal-700">
              Staff Portal
            </Link>
          </div>
        </div>
      </footer>

      {/* Legal Modal */}
      <AnimatePresence>
        {activeLegal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLegal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setActiveLegal(null)}
                className="absolute right-5 top-5 rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <X size={20} />
              </button>

              <p className="text-xs font-bold uppercase tracking-[3px] text-rose-500">
                Lumina Dental Legal
              </p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {activeLegal}
              </h3>
              <p className="mt-5 leading-7 text-slate-600">
                {legalContent[activeLegal]}
              </p>

              <button
                type="button"
                onClick={() => setActiveLegal(null)}
                className="mt-8 w-full rounded-full bg-teal-700 py-3 font-semibold text-white transition hover:bg-teal-800"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Footer;