import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const navLinks = [
  { name: "Home", sectionId: "home" },
  { name: "Treatments", sectionId: "treatments" },
  { name: "About", sectionId: "about" },
  { name: "Team", sectionId: "team" },
  { name: "Reviews", sectionId: "before-after" },
  { name: "Blog", sectionId: "blog" },
  { name: "Contact", sectionId: "contact" },
];

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSectionClick = (sectionId) => {
    setMobileMenu(false);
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
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-lg shadow-lg"
          : "bg-white shadow-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-8 lg:px-10">
        {/* Logo */}
        <Link
          to="/#home"
          onClick={(e) => {
            if (location.pathname === "/") {
              e.preventDefault();
              handleSectionClick("home");
            }
          }}
          className="whitespace-nowrap text-3xl font-bold tracking-tight text-teal-700"
        >
          Lumina Dental
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.name}
              type="button"
              onClick={() => handleSectionClick(link.sectionId)}
              className="relative cursor-pointer text-base font-medium text-slate-700 transition hover:text-teal-700 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-teal-700 after:transition-all hover:after:w-full"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Right Side */}
        <div className="hidden items-center gap-8 lg:flex">
          <a
            href="tel:+15550123456"
            className="flex items-center gap-2 whitespace-nowrap text-teal-700 transition hover:text-teal-800"
          >
            <Phone size={18} />
            <span className="text-base font-semibold">
              +1 (555) 012-3456
            </span>
          </a>

          <button
            type="button"
            onClick={() => handleSectionClick("appointment")}
            className="cursor-pointer rounded-full bg-rose-600 px-8 py-3 text-base font-semibold text-white transition-all duration-300 hover:bg-rose-700 hover:shadow-lg"
          >
            Book Appointment
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileMenu ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileMenu(!mobileMenu)}
          className="lg:hidden"
        >
          {mobileMenu ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.3 }}
            className="border-t bg-white shadow-xl lg:hidden"
          >
            <nav className="flex flex-col px-6 py-6">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => handleSectionClick(link.sectionId)}
                  className="border-b py-4 text-left text-lg font-medium text-slate-700 transition hover:text-teal-700"
                >
                  {link.name}
                </button>
              ))}

              <a
                href="tel:+15550123456"
                className="mt-6 flex items-center gap-2 text-teal-700"
              >
                <Phone size={20} />
                <span className="font-semibold">
                  +1 (555) 012-3456
                </span>
              </a>

              <button
                type="button"
                onClick={() => handleSectionClick("appointment")}
                className="mt-6 rounded-full bg-rose-600 py-4 text-lg font-semibold text-white transition hover:bg-rose-700"
              >
                Book Appointment
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;