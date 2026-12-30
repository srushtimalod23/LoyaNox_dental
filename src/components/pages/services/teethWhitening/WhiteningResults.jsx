import { motion } from "framer-motion";
import { Quote } from "lucide-react";

import beforeImg from "../../../../assets/images/whitening/before.jpg";
import afterImg from "../../../../assets/images/whitening/after.jpg";

function WhiteningResults() {
  return (
    <section id="whitening-results" className="bg-slate-50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="grid gap-10 lg:grid-cols-3">

          {/* Before & After */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <div className="grid gap-6 md:grid-cols-2">

              {/* Before */}
              <div className="group overflow-hidden rounded-3xl shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden">

                  <img
                    src={beforeImg}
                    alt="Before Teeth Whitening"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-5 top-5 rounded-full bg-black/60 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-white backdrop-blur-md">
                    Before
                  </span>

                </div>
              </div>

              {/* After */}
              <div className="group overflow-hidden rounded-3xl shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden">

                  <img
                    src={afterImg}
                    alt="After Teeth Whitening"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute right-5 top-5 rounded-full bg-teal-700 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-white">
                    After
                  </span>

                </div>
              </div>

            </div>
          </motion.div>

          {/* Testimonial */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex"
          >
            <div className="flex w-full flex-col justify-center rounded-[32px] bg-teal-700 p-10 text-white shadow-2xl">

              <Quote
                size={54}
                className="mb-8 opacity-90"
              />

              <p className="text-2xl italic leading-10">
                "I never realized how much my smile affected my
                confidence until I saw the results. The treatment
                was quick, comfortable, and completely transformed
                my smile."
              </p>

              <div className="mt-10">
                <h4 className="text-xl font-bold">
                  — Sarah M.
                </h4>

                <p className="mt-2 text-teal-100">
                  3 shades brighter in one session
                </p>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default WhiteningResults;