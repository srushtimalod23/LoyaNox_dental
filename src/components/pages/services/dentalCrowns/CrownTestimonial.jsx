import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

import patient from "../../../../assets/images/crowns/patient.jpg";
import result from "../../../../assets/images/crowns/result.jpg";

function CrownTestimonial() {
  return (
    <section id="crown-results" className="pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[36px] bg-slate-50 p-8 md:p-16"
        >
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* Left */}
            <div>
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

              <blockquote className="text-3xl font-bold leading-relaxed text-slate-900">
                "I was terrified of getting a crown, but the team made it
                incredibly comfortable. The colour match is perfect—I honestly
                can't tell which tooth is the crown. It feels exactly like my
                natural tooth."
              </blockquote>

              <div className="mt-10 flex items-center gap-5">
                <img
                  src={patient}
                  alt="Patient"
                  className="h-16 w-16 rounded-full object-cover shadow-lg"
                />

                <div>
                  <h4 className="font-bold text-slate-900">
                    Sarah J. Miller
                  </h4>

                  <p className="text-slate-500">
                    Crown Procedure • March 2024
                  </p>
                </div>
              </div>
            </div>

            {/* Right */}
            <motion.div
              whileHover={{ scale: 1.03, rotate: 0 }}
              transition={{ duration: 0.4 }}
              className="hidden lg:block"
            >
              <div className="overflow-hidden rounded-3xl border-8 border-white shadow-2xl rotate-2">
                <img
                  src={result}
                  alt="Dental Crown Result"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* Decorative Quote Icon */}
          <Quote
            size={180}
            strokeWidth={1}
            className="pointer-events-none absolute right-8 top-8 text-slate-300 opacity-20"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default CrownTestimonial;