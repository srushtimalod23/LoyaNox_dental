import { motion } from "framer-motion";
import {
  Search,
  Drill,
  Paintbrush,
  Smile,
} from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Examination",
    description:
      "We carefully examine the affected tooth using digital diagnostics to determine the extent of decay or damage.",
  },
  {
    icon: Drill,
    title: "Decay Removal",
    description:
      "Only the damaged portion of the tooth is gently removed, preserving as much healthy enamel as possible.",
  },
  {
    icon: Paintbrush,
    title: "Composite Placement",
    description:
      "A tooth-colored composite resin is applied in layers, shaped precisely, and hardened using a specialized curing light.",
  },
  {
    icon: Smile,
    title: "Polishing & Bite Check",
    description:
      "The restoration is polished for a natural shine, and your bite is adjusted to ensure complete comfort.",
  },
];

function Procedure() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl font-bold text-slate-900">
            The Restoration Journey
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Your treatment is quick, comfortable, and completed in just a few simple steps.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-1 -translate-x-1/2 rounded-full bg-teal-100 lg:block"></div>

          <div className="space-y-16">

            {steps.map((step, index) => {
              const Icon = step.icon;
              const left = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className={`flex flex-col items-center lg:flex-row ${
                    !left ? "lg:flex-row-reverse" : ""
                  }`}
                >

                  {/* Card */}
                  <div className="w-full lg:w-5/12">
                    <div className="rounded-3xl bg-slate-50 p-8 shadow-lg transition hover:shadow-xl">
                      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100">
                        <Icon className="h-8 w-8 text-teal-700" />
                      </div>

                      <h3 className="mb-3 text-2xl font-bold text-slate-900">
                        {step.title}
                      </h3>

                      <p className="leading-7 text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Circle */}
                  <div className="z-10 my-6 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-teal-600 text-xl font-bold text-white shadow-xl lg:mx-10">
                    {index + 1}
                  </div>

                  {/* Empty Space */}
                  <div className="hidden lg:block lg:w-5/12"></div>

                </motion.div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Procedure;