import { motion } from "framer-motion";
import {
  Sparkles,
  Gem,
  ScanLine,
  ShieldCheck,
} from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Seamless Aesthetics",
    description:
      "Hand-crafted porcelain bridges designed to perfectly match the color, shape, and translucency of your natural teeth.",
  },
  {
    icon: Gem,
    title: "Durable Materials",
    description:
      "Made using premium zirconia and medical-grade ceramics for exceptional strength and long-lasting performance.",
  },
  {
    icon: ScanLine,
    title: "Custom Fit",
    description:
      "Advanced digital scanning ensures every bridge is precisely fitted for superior comfort and natural function.",
  },
  {
    icon: ShieldCheck,
    title: "Restored Function",
    description:
      "Regain the confidence to eat, speak, and smile comfortably with a bridge engineered for a perfectly balanced bite.",
  },
];

function BridgeBenefits() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold tracking-[3px] text-teal-700">
            WHY CHOOSE US
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            The Serene Advantage
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Exceptional care extends beyond treatment. We combine premium
            materials, advanced technology, and artistic precision to create
            dental bridges that restore both function and confidence.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -10,
                }}
                className="group rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-teal-500 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 transition group-hover:bg-teal-600">
                  <Icon
                    size={30}
                    className="text-teal-700 group-hover:text-white"
                  />
                </div>

                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {benefit.title}
                </h3>

                <p className="leading-7 text-slate-600">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default BridgeBenefits;