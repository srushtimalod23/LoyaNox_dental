import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  Wrench,
  Leaf,
} from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Tooth-Colored",
    description:
      "Our composite resins are precisely matched to your natural tooth shade, making every restoration virtually invisible.",
  },
  {
    icon: ShieldCheck,
    title: "Durable",
    description:
      "Designed to withstand everyday chewing forces, composite fillings provide exceptional strength and can last for many years with proper care.",
  },
  {
    icon: Wrench,
    title: "Minimally Invasive",
    description:
      "Composite bonds directly to your tooth, allowing us to preserve more healthy natural enamel compared to traditional fillings.",
  },
  {
    icon: Leaf,
    title: "Mercury-Free",
    description:
      "We use only biocompatible, mercury-free materials to ensure safe, modern, and aesthetically pleasing restorations.",
  },
];

function Benefits() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold text-slate-900">
            Why Composite?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Modern restorative dentistry combines long-lasting durability with
            beautiful natural aesthetics.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.25 },
                }}
                className="group rounded-3xl border border-slate-200 bg-white p-10 shadow-lg transition-all hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white">
                  <Icon size={30} />
                </div>

                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="leading-7 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Benefits;