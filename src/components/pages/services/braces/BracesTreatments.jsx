import { motion } from "framer-motion";
import {
  ScanLine,
  Grid2x2,
  Smile,
  Baby,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const treatments = [
  {
    title: "Invisalign®",
    description:
      "Clear, removable aligners that straighten teeth without the appearance of traditional braces. Perfect for professionals, students, and active lifestyles.",
    icon: ScanLine,
    color: "bg-teal-100 text-teal-700",
  },
  {
    title: "Precision Braces",
    description:
      "Modern ceramic and stainless-steel braces provide maximum control for complex bite corrections with faster and more predictable treatment results.",
    icon: Grid2x2,
    color: "bg-rose-100 text-rose-600",
  },
  {
    title: "Ceramic Braces",
    description:
      "Tooth-coloured ceramic brackets blend naturally with your smile while providing the same outstanding performance as traditional braces.",
    icon: Smile,
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    title: "Pediatric Ortho",
    description:
      "Early orthodontic care for children from age 7 helps guide jaw development, create space for permanent teeth, and reduce future orthodontic problems.",
    icon: Baby,
    color: "bg-amber-100 text-amber-600",
  },
];

function BracesTreatments() {
  const navigate = useNavigate();
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <span className="inline-block rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold tracking-[3px] text-teal-700">
            TREATMENT OPTIONS
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Treatment Tailored to You
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Discover our range of advanced orthodontic solutions designed for
            comfort, efficiency, and exceptional smile transformations.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {treatments.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -12,
                }}
                className="group rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm transition-all duration-500 hover:shadow-2xl"
              >
                {/* Icon */}
                <div
                  className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl ${item.color} transition-transform duration-500 group-hover:scale-110`}
                >
                  <Icon size={34} />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-5 leading-8 text-slate-600">
                  {item.description}
                </p>

                {/* Learn More */}
                <button
                  type="button"
                  onClick={() => navigate("/#appointment", { state: { treatment: "Braces" } })}
                  className="mt-8 inline-flex cursor-pointer items-center gap-2 font-semibold text-rose-600 transition-all duration-300 group-hover:gap-4"
                >
                  Learn More
                  <ArrowRight size={18} />
                </button>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default BracesTreatments;