import { motion } from "framer-motion";
import { School, Award } from "lucide-react";
import educationImg from "../../../assets/images/team/education.jpg";

function SarahEducation() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="mb-10 text-5xl font-bold text-slate-900">
              Academic Excellence
            </h2>

            <div className="space-y-10">
              <div className="flex gap-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-100">
                  <School className="h-7 w-7 text-teal-700" />
                </div>

                <div>
                  <h4 className="mb-2 text-2xl font-bold text-slate-900">
                    Doctor of Dental Medicine
                  </h4>

                  <p className="leading-7 text-slate-600">
                    University of Pennsylvania School of Dental
                    Medicine. Graduated with top honors and
                    clinical distinction.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-100">
                  <Award className="h-7 w-7 text-teal-700" />
                </div>

                <div>
                  <h4 className="mb-2 text-2xl font-bold text-slate-900">
                    Orthodontic Specialization
                  </h4>

                  <p className="leading-7 text-slate-600">
                    Three-year intensive residency focused on
                    advanced dentofacial orthopedics and
                    biomechanics.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src={educationImg}
              alt="Academic Excellence"
              className="aspect-[4/5] w-full rounded-[40px] object-cover shadow-2xl"
            />

            <div className="absolute -bottom-8 -left-8 hidden rounded-3xl bg-white p-8 shadow-xl md:block">
              <h3 className="text-5xl font-bold text-teal-700">
                15+
              </h3>

              <p className="mt-2 max-w-[180px] text-slate-600">
                Years of specialized clinical experience
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default SarahEducation;