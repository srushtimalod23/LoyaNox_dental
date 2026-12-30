import { motion } from "framer-motion";
import {
  Layers3,
  Sparkles,
  Smile,
  ScanLine,
} from "lucide-react";

const services = [
  {
    icon: Layers3,
    title: "Porcelain Veneers",
    description:
      "Ultra-thin porcelain layers crafted for natural light reflection.",
  },
  {
    icon: Sparkles,
    title: "Smile Makeovers",
    description:
      "Comprehensive reconstructive plans tailored to facial symmetry.",
  },
  {
    icon: Smile,
    title: "Professional Whitening",
    description:
      "Laser-activated whitening systems for lasting brilliance.",
  },
  {
    icon: ScanLine,
    title: "Invisalign® Elite",
    description:
      "Advanced orthodontic alignment using invisible aligners.",
  },
];

function ClinicalFocus() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="font-semibold uppercase tracking-[4px] text-rose-500">
              Expertise
            </span>

            <h2 className="mt-4 text-5xl font-bold text-slate-900">
              Clinical Expertise
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Focused on the intersection of biological health and refined
              aesthetics, Dr. Wilson utilizes state-of-the-art digital
              scanning and 3D smile design protocols.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden md:block"
          >
            <span className="border-b-2 border-teal-700 pb-2 font-semibold tracking-[3px] text-teal-700 uppercase">
              Precision Care
            </span>
          </motion.div>

        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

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
                whileHover={{
                  y: -10,
                }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-500 hover:border-teal-600"
              >
                {/* Background Circle */}
                <div className="absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-teal-100 transition-all duration-700 group-hover:scale-[3]" />

                <div className="relative z-10">

                  <div className="mb-6 inline-flex rounded-2xl bg-teal-100 p-4">
                    <Icon className="h-8 w-8 text-teal-700" />
                  </div>

                  <h3 className="mb-4 text-2xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <motion.p
                    initial={{ opacity: 0.6 }}
                    whileHover={{ opacity: 1 }}
                    className="leading-7 text-slate-600"
                  >
                    {service.description}
                  </motion.p>

                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default ClinicalFocus;