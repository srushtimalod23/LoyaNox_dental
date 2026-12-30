import { motion } from "framer-motion";
import {
  Search,
  Wrench,
  Gem,
  Smile,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Consultation",
    icon: Search,
    description:
      "Comprehensive examination with digital X-rays and 3D scanning to create a personalized treatment plan for your dental bridge.",
  },
  {
    number: "02",
    title: "Preparation",
    icon: Wrench,
    description:
      "The supporting teeth are carefully prepared to provide a secure and long-lasting foundation for your custom bridge.",
  },
  {
    number: "03",
    title: "Fabrication",
    icon: Gem,
    description:
      "Your bridge is handcrafted from premium porcelain or zirconia to perfectly match the colour and shape of your natural teeth.",
  },
  {
    number: "04",
    title: "Placement",
    icon: Smile,
    description:
      "Your custom bridge is permanently bonded, restoring your smile, bite, and confidence with exceptional precision.",
  },
];

function BridgeProcess() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-700 py-24 text-white">

      {/* Background Glow */}
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-white/10 blur-[120px]" />

      <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-cyan-300/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold tracking-[3px] text-white">
            TREATMENT PROCESS
          </span>

          <h2 className="mt-6 text-5xl font-bold">
            The Bridge Journey
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/80">
            A simple four-step process designed to restore your smile with
            precision, comfort, and long-lasting results.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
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
                className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-300 hover:bg-white/10"
              >
                {/* Large Number */}
                <h1 className="absolute right-6 top-3 text-7xl font-bold text-white/10">
                  {step.number}
                </h1>

                {/* Icon */}
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 transition group-hover:bg-white">
                  <Icon
                    size={30}
                    className="text-white group-hover:text-teal-700"
                  />
                </div>

                {/* Title */}
                <h3 className="mb-4 text-2xl font-bold">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="leading-7 text-white/75">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default BridgeProcess;