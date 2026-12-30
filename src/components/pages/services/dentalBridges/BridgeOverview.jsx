import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

import overview from "../../../../assets/images/bridges/overview.jpg";

const benefits = [
  "Prevents remaining teeth from shifting",
  "Restores the ability to chew and speak properly",
  "Maintains the natural shape of your face",
];

function BridgeOverview() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="group relative">
            <div className="absolute -inset-4 rounded-[36px] bg-teal-500/10 blur-xl transition-all duration-500 group-hover:bg-teal-500/20" />

            <img
              src={overview}
              alt="Dental Bridge"
              className="relative h-[520px] w-full rounded-[32px] object-cover shadow-2xl transition duration-700 group-hover:scale-[1.02]"
            />
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-7"
        >
          <div>
            <span className="rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold tracking-[3px] text-teal-700">
              RESTORATIVE DENTISTRY
            </span>

            <h2 className="mt-6 text-5xl font-bold text-slate-900">
              The Art of Seamless Restoration
            </h2>
          </div>

          <p className="text-lg leading-8 text-slate-600">
            A dental bridge is a permanent solution designed to replace one or
            more missing teeth. It restores your smile using custom-crafted
            crowns that anchor securely to the surrounding natural teeth,
            creating a seamless and durable restoration.
          </p>

          <p className="text-lg leading-8 text-slate-600">
            Every bridge is handcrafted from premium porcelain to perfectly
            replicate the colour, translucency, and strength of natural enamel,
            delivering a restoration that looks and feels completely natural.
          </p>

          <div className="space-y-5 pt-4">
            {benefits.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15 }}
                className="flex items-center gap-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100">
                  <CheckCircle
                    className="text-teal-700"
                    size={22}
                  />
                </div>

                <p className="text-lg font-semibold text-slate-800">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default BridgeOverview;