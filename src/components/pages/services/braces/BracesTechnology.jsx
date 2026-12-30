import { motion } from "framer-motion";
import { Check } from "lucide-react";

import technology from "../../../../assets/images/braces/technology.jpg";

const features = [
  "Virtual Smile Simulation",
  "Precision Alignment Tracking",
  "Faster Lab Turnaround",
];

function BracesTechnology() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-[48px] bg-slate-50 p-8 md:p-16 lg:p-20">
          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="order-2 lg:order-1"
            >
              <div className="overflow-hidden rounded-[32px] shadow-2xl">
                <img
                  src={technology}
                  alt="3D Dental Scanner"
                  className="h-[550px] w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="order-1 lg:order-2"
            >
              <span className="rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold tracking-[3px] text-teal-700">
                ADVANCED TECHNOLOGY
              </span>

              <h2 className="mt-6 text-5xl font-bold text-slate-900">
                Advanced 3D Imaging & Simulation
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                We've eliminated uncomfortable traditional impressions using
                advanced 3D digital scanners. Our technology captures thousands
                of images every second to create an incredibly accurate digital
                model of your smile for faster, more precise treatment.
              </p>

              <div className="mt-10 space-y-6">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                      <Check size={20} />
                    </div>

                    <span className="text-lg font-semibold text-slate-900">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default BracesTechnology;