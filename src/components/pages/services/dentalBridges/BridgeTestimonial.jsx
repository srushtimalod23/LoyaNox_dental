import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

import beforeAfter from "../../../../assets/images/bridges/before-after.jpg";

function BridgeTestimonial() {
  return (
    <section id="bridge-results" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-[40px] bg-white shadow-2xl"
        >
          <div className="grid items-center lg:grid-cols-2">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="overflow-hidden"
            >
              <img
                src={beforeAfter}
                alt="Dental Bridge Before and After"
                className="h-[500px] w-full object-cover transition duration-700 hover:scale-105"
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative p-10 md:p-16"
            >
              {/* Quote Icon */}
              <Quote
                size={80}
                className="absolute right-10 top-10 text-teal-100"
              />

              {/* Rating */}
              <div className="mb-6 flex gap-1">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={22}
                    fill="#F59E0B"
                    color="#F59E0B"
                  />
                ))}
              </div>

              <h2 className="text-4xl font-bold italic leading-tight text-slate-900">
                “A Transformation Beyond My Expectations.”
              </h2>

              <p className="mt-8 text-lg leading-8 text-slate-600">
                After losing a tooth in an accident, I was nervous about the
                treatment. The entire team made me feel relaxed from the first
                consultation. My custom dental bridge looks completely natural,
                feels comfortable, and restored both my smile and confidence.
              </p>

              <div className="mt-10 border-l-4 border-teal-600 pl-5">
                <h4 className="text-xl font-bold text-slate-900">
                  Michael R.
                </h4>

                <p className="mt-1 uppercase tracking-[3px] text-slate-500">
                  Patient Since 2022
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default BridgeTestimonial;