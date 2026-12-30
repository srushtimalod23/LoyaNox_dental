import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    initials: "SM",
    name: "Sarah Mitchell",
    role: "Full Smile Makeover Patient",
    review:
      "I have always had extreme dental anxiety, but Dr. Chen's gentle demeanor and thorough explanations put me at ease immediately. The results of my smile makeover are better than I could have ever imagined.",
    color: "bg-teal-100 text-teal-700",
  },
  {
    initials: "JR",
    name: "James Reynolds",
    role: "Cosmetic Veneers Patient",
    review:
      "The attention to detail in Dr. Chen's work is unmatched. He took the time to understand exactly what I wanted and executed it with such precision. Truly a world-class professional.",
    color: "bg-rose-100 text-rose-600",
  },
];

function Testimonials() {
  return (
    <section className="bg-slate-100 py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="font-semibold uppercase tracking-[4px] text-rose-500">
            Testimonials
          </p>

          <h2 className="mt-3 text-5xl font-bold text-slate-900">
            Patient Perspectives
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Hear from those who have experienced Dr. Chen's unique
            approach to care.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 lg:grid-cols-2">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              whileHover={{ y: -8 }}
              className="rounded-3xl bg-white p-10 shadow-lg transition-all"
            >
              {/* Stars */}
              <div className="mb-6 flex gap-1 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    fill="currentColor"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="mb-8 leading-8 text-slate-600">
                "{item.review}"
              </p>

              {/* Patient */}
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full font-bold ${item.color}`}
                >
                  {item.initials}
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900">
                    {item.name}
                  </h4>

                  <p className="text-sm text-slate-500">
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

export default Testimonials;