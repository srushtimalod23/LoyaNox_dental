import { motion } from "framer-motion";
import { Flower2, ScanHeart } from "lucide-react";

import clinic1 from "../../../assets/images/team/clinic1.jpg";
import clinic2 from "../../../assets/images/team/clinic2.jpg";
import clinic3 from "../../../assets/images/team/clinic3.jpg";
import clinic4 from "../../../assets/images/team/clinic4.jpg";

function DayAtSerene() {
  return (
    <section className="overflow-hidden bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-12">

          {/* Left Content */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <span className="font-semibold uppercase tracking-[4px] text-rose-500">
              Inside Our Clinic
            </span>

            <h2 className="mt-4 text-5xl font-bold text-slate-900">
              A Day at Serene
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Step inside our clinic, where clinical excellence meets a
              boutique atmosphere. Dr. Sarah Miller ensures every visit is
              comfortable, personalized, and stress-free from consultation
              to treatment.
            </p>

            <div className="mt-10 flex gap-5">

              <div className="rounded-3xl bg-white p-6 shadow-lg">
                <Flower2 className="mb-3 h-8 w-8 text-rose-500" />

                <h4 className="font-semibold text-slate-900">
                  Stress-Free
                </h4>

                <p className="mt-2 text-sm text-slate-600">
                  Calm environment designed for patient comfort.
                </p>
              </div>

              <div className="rounded-3xl bg-white p-6 shadow-lg">
                <ScanHeart className="mb-3 h-8 w-8 text-teal-700" />

                <h4 className="font-semibold text-slate-900">
                  Latest Tech
                </h4>

                <p className="mt-2 text-sm text-slate-600">
                  Digital scanners and modern orthodontic equipment.
                </p>
              </div>

            </div>
          </motion.div>

          {/* Right Gallery */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-2 gap-5">

              {/* Left Column */}

              <div className="space-y-5 pt-12">

                <div className="overflow-hidden rounded-3xl shadow-xl">
                  <img
                    src={clinic1}
                    alt="Clinic"
                    className="aspect-square w-full object-cover transition duration-700 hover:scale-110"
                  />
                </div>

                <div className="overflow-hidden rounded-3xl shadow-xl">
                  <img
                    src={clinic2}
                    alt="Treatment"
                    className="aspect-[3/4] w-full object-cover transition duration-700 hover:scale-110"
                  />
                </div>

              </div>

              {/* Right Column */}

              <div className="space-y-5">

                <div className="overflow-hidden rounded-3xl shadow-xl">
                  <img
                    src={clinic3}
                    alt="Reception"
                    className="aspect-[3/4] w-full object-cover transition duration-700 hover:scale-110"
                  />
                </div>

                <div className="overflow-hidden rounded-3xl shadow-xl">
                  <img
                    src={clinic4}
                    alt="Doctor"
                    className="aspect-square w-full object-cover transition duration-700 hover:scale-110"
                  />
                </div>

              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default DayAtSerene;