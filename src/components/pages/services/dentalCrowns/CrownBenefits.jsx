import { motion } from "framer-motion";
import {
  ShieldCheck,
  Sparkles,
  Clock3,
  Smile,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Exceptional Strength",
    description:
      "Engineered to withstand daily biting and chewing while protecting damaged teeth for years.",
    color: "bg-teal-100 text-teal-700",
  },
  {
    icon: Sparkles,
    title: "Natural Appearance",
    description:
      "Premium porcelain crowns are carefully color-matched to blend seamlessly with your natural smile.",
    color: "bg-rose-100 text-rose-600",
  },
  {
    icon: Clock3,
    title: "Long-Lasting",
    description:
      "With proper oral hygiene and regular checkups, dental crowns can last 15 years or even longer.",
    color: "bg-teal-100 text-teal-700",
  },
  {
    icon: Smile,
    title: "Comfortable Fit",
    description:
      "Digital scanning technology ensures a precise, comfortable fit that feels completely natural.",
    color: "bg-rose-100 text-rose-600",
  },
];

function CrownBenefits() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-teal-700">
            Why Choose Our Crowns
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 lg:text-5xl">
            The Crown Advantage
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Every dental crown is crafted using premium materials and advanced
            technology to restore your smile with lasting strength, beauty, and
            comfort.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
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
                className="group rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm transition-all duration-300 hover:border-teal-200 hover:shadow-xl"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${benefit.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={30} />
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

export default CrownBenefits;
