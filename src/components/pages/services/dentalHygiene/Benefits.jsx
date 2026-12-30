import { motion } from "framer-motion";
import {
  ShieldCheck,
  Heart,
  Sun,
  Wind,
} from "lucide-react";

import benefitsImage from "../../../../assets/images/dental-hygiene/benefits.jpg";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Prevents Cavities",
    description:
      "Regular cleaning removes plaque and tartar that cause tooth decay and enamel erosion.",
  },
  {
    icon: Heart,
    title: "Stops Bone Loss",
    description:
      "Professional hygiene prevents gum disease that can eventually lead to jawbone degradation and tooth loss.",
  },
  {
    icon: Sun,
    title: "Brightens Smile",
    description:
      "Remove stains caused by coffee, tea, and food that everyday brushing cannot eliminate.",
  },
  {
    icon: Wind,
    title: "Fresh Breath",
    description:
      "By removing bacteria deep below the gumline, your breath stays fresh and your mouth remains healthier.",
  },
];

function Benefits() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2 lg:px-8">
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="order-2 lg:order-1"
        >
          <div className="relative overflow-hidden rounded-3xl shadow-2xl">
            <img
              src={benefitsImage}
              alt="Healthy Smile"
              className="h-[700px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-teal-900/10"></div>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="order-1 space-y-10 lg:order-2"
        >
          <div>
            <h2 className="mb-5 text-5xl font-bold text-slate-900">
              Why Hygiene Matters
            </h2>

            <p className="text-lg leading-8 text-slate-600">
              Preventative care is the most effective way to maintain a
              lifelong smile and avoid expensive dental procedures later.
            </p>
          </div>

          <div className="space-y-8">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  whileHover={{ x: 8 }}
                  className="flex items-start gap-5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                    <Icon size={24} />
                  </div>

                  <div>
                    <h4 className="mb-2 text-2xl font-bold text-slate-900">
                      {item.title}
                    </h4>

                    <p className="leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Benefits;