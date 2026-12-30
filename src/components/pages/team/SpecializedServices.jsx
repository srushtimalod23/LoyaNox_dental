import { motion } from "framer-motion";
import { Sparkles, Wand2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Full Smile Makeover",
    description:
      "Comprehensive transformations designed to harmonize with your unique facial features.",
    icon: Sparkles,
    color: "bg-teal-100 text-teal-700",
    link: "/services/teeth-whitening",
  },
  {
    title: "Artisanal Restorations",
    description:
      "Hand-crafted porcelain crowns and bridges that mimic the natural translucency of real enamel.",
    icon: Wand2,
    color: "bg-rose-100 text-rose-600",
    link: "/services/dental-crowns",
  },
];

function SpecializedServices() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-12 lg:grid-cols-12">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 lg:col-span-4"
          >
            <p className="font-semibold uppercase tracking-[4px] text-rose-500">
              Services
            </p>

            <h2 className="text-4xl font-bold text-slate-900">
              Specialized Excellence
            </h2>

            <p className="text-lg leading-8 text-slate-600">
              Dr. Chen focuses on high-impact treatments that combine
              health restoration with aesthetic perfection.
            </p>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-semibold text-teal-700 transition hover:gap-3"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </motion.div>

          {/* Right */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">

            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <Link
                  key={service.title}
                  to={service.link}
                  className="block"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.2,
                      duration: 0.6,
                    }}
                    whileHover={{ y: -8 }}
                    className="group h-full rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition hover:border-teal-300 hover:shadow-xl"
                  >
                    <div
                      className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${service.color}`}
                    >
                      <Icon size={30} />
                    </div>

                    <h3 className="mb-3 text-2xl font-bold text-slate-900">
                      {service.title}
                    </h3>

                    <p className="leading-7 text-slate-600">
                      {service.description}
                    </p>
                  </motion.div>
                </Link>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}

export default SpecializedServices;