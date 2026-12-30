import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah J.",
    role: "Full Smile Makeover Patient",
    review:
      "Dr. Wilson didn't just fix my teeth; he restored my confidence. The entire process for my porcelain veneers was painless and the results are incredibly natural. People notice my smile, but they never guess it's dental work.",
  },
  {
    name: "Michael R.",
    role: "Veneers & Whitening Patient",
    review:
      "The attention to detail is unmatched. Dr. Wilson spent hours discussing the nuances of tooth shape and shade with me. I've never felt so heard by a medical professional. Lumina Dental is a world-class facility.",
  },
];

function PatientPerspectives() {
  return (
    <section className="bg-slate-900 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <p className="mb-3 uppercase tracking-[5px] text-teal-400 font-semibold">
            Testimonials
          </p>

          <h2 className="text-5xl font-bold">
            Patient Perspectives
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-10 lg:grid-cols-2">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
              className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-sm"
            >
              {/* Quote */}
              <div className="mb-6 text-7xl leading-none text-teal-400/30">
                “
              </div>

              {/* Stars */}
              <div className="mb-6 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="mb-8 text-lg leading-8 text-slate-300 italic">
                {item.review}
              </p>

              {/* User */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 text-lg font-bold text-white">
                  {item.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>

                <div>
                  <h4 className="text-lg font-semibold">
                    {item.name}
                  </h4>

                  <p className="text-sm text-slate-400">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PatientPerspectives;