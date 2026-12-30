import {
  Sparkles,
  ShieldPlus,
  Crown,
  GitBranch,
  ScanLine,
  Smile,
} from "lucide-react";

import ServiceCard from "./ServicesCard";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Dental Hygiene",
    description:
      "Routine cleanings to keep your gums healthy and your smile bright.",
    price: "From $99",
    icon: Sparkles,
    link: "/services/dental-hygiene",
  },

  {
    title: "Fillings",
    description:
      "Natural-looking restorations for damaged or decayed teeth.",
    price: "From $150",
    icon: ShieldPlus,
    link: "/services/composite-fillings",
  },

  {
    title: "Dental Crowns",
    description:
      "Strengthen and protect your natural teeth with custom crowns.",
    price: "From $800",
    icon: Crown,
    link: "/services/dental-crowns",
  },

  {
  title: "Dental Bridges",
  description:
    "Fill gaps between missing teeth with custom-crafted dental bridges.",
  price: "From $1200",
  icon: GitBranch,
  link: "/services/dental-bridges",
},

  {
    title: "Braces",
    description:
      "Traditional and invisible alignment options for all ages.",
    price: "From $3500",
    icon: ScanLine,
    link: "/services/braces",
  },

  {
  title: "Teeth Whitening",
  description:
    "Professional whitening treatments for instant brightness.",
  price: "From $299",
  icon: Smile,
  link: "/services/teeth-whitening",
},
];

function Services() {
  return (
    <section id="services" className="py-24">

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mb-16 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">

          <div>

            <span className="font-semibold uppercase tracking-[4px] text-rose-500">
              Our Services
            </span>

            <h2 className="mt-4 text-5xl font-bold text-slate-900">
              Our Treatments
            </h2>

          </div>

          <Link
  to="/services"
  className="font-semibold text-teal-700 hover:underline"
>
  View All Treatments →
</Link>
        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
              delay={index * 0.15}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;