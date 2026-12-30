import { motion } from "framer-motion";

import crown1 from "../../../../assets/images/crowns/crown1.jpg";
import crown2 from "../../../../assets/images/crowns/crown2.jpg";

function CrownOverview() {
  return (
    <section className="mx-4 overflow-hidden rounded-[40px] bg-slate-50 py-24 md:mx-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            <div className="grid grid-cols-2 gap-5">
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="translate-y-8 overflow-hidden rounded-3xl shadow-xl"
              >
                <img
                  src={crown1}
                  alt="Premium Ceramic Crown"
                  className="aspect-square w-full object-cover transition duration-700 hover:scale-110"
                />
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03 }}
                className="overflow-hidden rounded-3xl shadow-xl"
              >
                <img
                  src={crown2}
                  alt="Luxury Dental Clinic"
                  className="aspect-square w-full object-cover transition duration-700 hover:scale-110"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <span className="inline-block rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-teal-700">
              Restore Your Smile
            </span>

            <h2 className="mt-6 text-4xl font-bold text-slate-900 lg:text-5xl">
              What are Dental Crowns?
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              A dental crown is a custom-made protective cap placed over a
              damaged or weakened tooth to restore its strength, appearance,
              and functionality. At our clinic, crowns are carefully designed
              to blend naturally with your existing teeth for a flawless smile.
            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Using premium materials such as{" "}
              <span className="font-semibold text-teal-700">
                Porcelain
              </span>{" "}
              and{" "}
              <span className="font-semibold text-teal-700">
                Zirconia
              </span>
              , we create restorations that combine exceptional durability with
              lifelike translucency, ensuring beautiful and long-lasting
              results.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <div className="rounded-2xl bg-white px-6 py-5 shadow-lg">
                <h4 className="text-3xl font-bold text-teal-700">15+</h4>
                <p className="text-sm text-slate-500">
                  Years Experience
                </p>
              </div>

              <div className="rounded-2xl bg-white px-6 py-5 shadow-lg">
                <h4 className="text-3xl font-bold text-rose-600">5000+</h4>
                <p className="text-sm text-slate-500">
                  Crowns Placed
                </p>
              </div>

              <div className="rounded-2xl bg-white px-6 py-5 shadow-lg">
                <h4 className="text-3xl font-bold text-amber-500">98%</h4>
                <p className="text-sm text-slate-500">
                  Patient Satisfaction
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default CrownOverview;