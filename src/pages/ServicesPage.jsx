import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldPlus,
  Crown,
  GitBranch,
  ScanLine,
  Smile,
  ArrowRight,
  CalendarDays,
} from "lucide-react";
import { Link } from "react-router-dom";

const allServices = [
  {
    title: "Dental Hygiene",
    category: "Preventive",
    description:
      "Routine cleanings, gentle scaling, and periodontal assessments to keep your gums healthy and your smile bright.",
    price: "From $99",
    duration: "45 min",
    icon: Sparkles,
    link: "/services/dental-hygiene",
  },
  {
    title: "Composite Fillings",
    category: "Restorative",
    description:
      "Tooth-colored resin restorations that repair decay or damage while blending seamlessly with natural enamel.",
    price: "From $150",
    duration: "45 min",
    icon: ShieldPlus,
    link: "/services/composite-fillings",
  },
  {
    title: "Dental Crowns",
    category: "Restorative",
    description:
      "Custom porcelain and zirconia crowns that strengthen, protect, and restore damaged teeth with lasting precision.",
    price: "From $800",
    duration: "2 visits",
    icon: Crown,
    link: "/services/dental-crowns",
  },
  {
    title: "Dental Bridges",
    category: "Restorative",
    description:
      "Hand-crafted fixed bridges that fill gaps left by missing teeth, restoring comfortable chewing and natural alignment.",
    price: "From $1200",
    duration: "2 visits",
    icon: GitBranch,
    link: "/services/dental-bridges",
  },
  {
    title: "Braces & Aligners",
    category: "Orthodontics",
    description:
      "Traditional braces, ceramic brackets, and Invisalign clear aligners tailored for children, teens, and adults.",
    price: "From $3500",
    duration: "12-18 mo",
    icon: ScanLine,
    link: "/services/braces",
  },
  {
    title: "Teeth Whitening",
    category: "Cosmetic",
    description:
      "Clinically supervised in-office whitening treatments designed to lift deep stains safely in a single visit.",
    price: "From $299",
    duration: "60 min",
    icon: Smile,
    link: "/services/teeth-whitening",
  },
];

const categories = ["All", "Preventive", "Restorative", "Cosmetic", "Orthodontics"];

function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? allServices
      : allServices.filter((item) => item.category === activeCategory);

  return (
    <main className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-teal-700">
            Comprehensive Care
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight text-slate-900 md:text-6xl">
            All Dental Treatments
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Explore our complete suite of preventive, restorative, cosmetic, and
            orthodontic treatments — tailored around your comfort and long-term
            oral health.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-teal-700 text-white shadow-md"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-teal-600 hover:text-teal-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Service Cards */}
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-teal-300 hover:shadow-xl"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                    <Icon size={28} />
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    {service.category}
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-slate-900">
                  {service.title}
                </h2>

                <p className="mt-4 flex-1 leading-7 text-slate-600">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-sm">
                  <span className="font-bold text-teal-700">{service.price}</span>
                  <span className="text-slate-500">{service.duration}</span>
                </div>

                <Link
                  to={service.link}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-teal-700"
                >
                  View Details
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 rounded-[36px] bg-gradient-to-r from-teal-700 to-emerald-600 px-8 py-14 text-center text-white shadow-2xl"
        >
          <h2 className="text-3xl font-bold md:text-4xl">
            Not sure which treatment is right for you?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-teal-50">
            Schedule a personalized consultation and our specialists will build
            a clear, transparent care plan tailored to your smile goals.
          </p>
          <Link
            to="/#appointment"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-teal-700 shadow-lg transition hover:bg-slate-100"
          >
            <CalendarDays size={20} />
            Book a Consultation
          </Link>
        </motion.div>
      </div>
    </main>
  );
}

export default ServicesPage;
