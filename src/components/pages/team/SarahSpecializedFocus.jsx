import { motion } from "framer-motion";
import {
  ScanLine,
  Braces,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Invisalign®",
    description:
      "Clear, removable aligners for a discreet transformation. Perfect for busy professionals and active teens.",
    icon: ScanLine,
  },
  {
    title: "Traditional Braces",
    description:
      "Modern metal and ceramic braces designed for precise tooth movement and lasting results.",
    icon: Braces,
  },
  {
    title: "Smile Enhancement",
    description:
      "Comprehensive orthodontic treatments to improve bite alignment, facial balance, and confidence.",
    icon: Sparkles,
  },
];

function SarahSpecializedFocus() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl font-bold text-slate-900">
            Specialized Focus
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Modern orthodontic solutions tailored to your unique
            lifestyle and smile goals.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -10 }}
                className="rounded-[32px] border border-slate-200 bg-slate-50 p-10 shadow-lg transition"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-teal-100 p-4">
                  <Icon className="h-8 w-8 text-teal-700" />
                </div>

                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mb-8 leading-7 text-slate-600">
                  {service.description}
                </p>

                <Link
                  to="/services/braces"
                  className="group flex items-center gap-2 font-semibold text-teal-700"
                >
                  Learn More
                  <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SarahSpecializedFocus;