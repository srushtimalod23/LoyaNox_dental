import { motion } from "framer-motion";
import { Star } from "lucide-react";

function EmmaPerspectives() {
  const testimonials = [
    {
      review:
        "I've always been anxious about dental appointments, but Emma's gentle touch and explanation of everything she's doing completely changed my experience. I actually look forward to my cleanings now!",
      author: "Sarah J.",
      duration: "Patient for 4 years",
    },
    {
      review:
        "Emma is incredibly thorough and knowledgeable. She took the time to show me exactly how to improve my flossing routine without being condescending. My gum health has never been better.",
      author: "Michael R.",
      duration: "Patient for 2 years",
    },
  ];

  return (
    <section className="bg-slate-50 py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">

          {/* Left Side */}
          <motion.div
            className="md:col-span-4"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Patient Perspectives
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed">
              The most rewarding part of Emma's work is the lasting
              relationships built on trust.
            </p>
          </motion.div>

          {/* Testimonials */}
          <div className="md:col-start-6 md:col-span-7 space-y-8">

            {testimonials.map((item, index) => (
              <motion.div
                key={index}
                className="
                  bg-white
                  rounded-3xl
                  p-8 md:p-12
                  shadow-lg
                  border border-gray-100
                  hover:-translate-y-2
                  hover:shadow-xl
                  transition-all
                  duration-300
                "
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
              >
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="text-lg italic leading-relaxed text-slate-700 mb-8">
                  "{item.review}"
                </p>

                {/* Author */}
                <div className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                  — {item.author}, {item.duration}
                </div>
              </motion.div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default EmmaPerspectives;