import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Quote,
  Stethoscope,
} from "lucide-react";

function Education() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-12 lg:grid-cols-3">

          {/* Academic Excellence */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="mb-8 text-3xl font-bold text-slate-900">
              Academic Excellence
            </h2>

            <div className="space-y-8">

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-teal-100 p-3">
                  <GraduationCap className="h-6 w-6 text-teal-700" />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Doctor of Dental Medicine
                  </h3>

                  <p className="mt-1 text-slate-600">
                    University of Pennsylvania School of Dental Medicine
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-rose-100 p-3">
                  <Award className="h-6 w-6 text-rose-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Advanced Cosmetic Fellowship
                  </h3>

                  <p className="mt-1 text-slate-600">
                    Las Vegas Institute for Advanced Dental Studies
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-8 text-3xl font-bold text-slate-900">
              Core Philosophy
            </h2>

            <div className="rounded-3xl bg-white p-8 shadow-xl">

              <Quote className="mb-5 h-10 w-10 text-teal-600" />

              <p className="italic leading-8 text-slate-600">
                "I believe that dentistry should be a partnership between
                patient and practitioner. My goal is to create a sanctuary
                where clinical excellence meets unwavering comfort."
              </p>

            </div>
          </motion.div>

          {/* Clinical Focus */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="mb-8 text-3xl font-bold text-slate-900">
              Clinical Focus
            </h2>

            <div className="flex flex-wrap gap-3">

              {[
                "Cosmetic Rehabilitation",
                "Digital Smile Design",
                "Sleep Apnea Therapy",
                "Implant Restoration",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow-md transition hover:shadow-lg"
                >
                  <Stethoscope className="h-4 w-4 text-teal-600" />

                  <span className="text-sm font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Education;