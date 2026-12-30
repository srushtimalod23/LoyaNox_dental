import { motion } from "framer-motion";
import { BadgeCheck, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const includes = [
  "Digital diagnostic scans & 3D imaging",
  "Custom-shaded premium porcelain bridge",
  "Temporary bridge for immediate function",
  "5-Year craftsmanship warranty",
];

const finance = [
  {
    title: "CareCredit®",
    plan: "6–24 Month Financing",
  },
  {
    title: "LendingClub",
    plan: "Low Interest Plans",
  },
  {
    title: "In-House Savings",
    plan: "15% Off New Patients",
  },
];

function BridgePricing() {
  const navigate = useNavigate();
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold tracking-[3px] text-teal-700">
            TRANSPARENT PRICING
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Investment in Your Smile
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We believe exceptional dental care should be transparent and
            accessible. Every dental bridge is handcrafted using premium
            materials and advanced digital technology to ensure outstanding
            aesthetics and long-lasting durability.
          </p>

          <div className="mt-8 flex items-end gap-3">
            <span className="text-6xl font-bold text-teal-700">
              From $1200
            </span>

            <span className="pb-2 text-lg text-slate-500">
              / per unit
            </span>
          </div>

          {/* Included */}
          <div className="mt-10 rounded-[32px] bg-white p-8 shadow-lg">
            <h3 className="mb-6 text-2xl font-bold text-slate-900">
              What's Included
            </h3>

            <div className="space-y-5">
              {includes.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 }}
                  className="flex items-center gap-4"
                >
                  <CheckCircle
                    className="text-teal-600"
                    size={22}
                  />

                  <span className="text-slate-700">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[40px] bg-white p-10 shadow-2xl"
        >
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-100">
              <BadgeCheck
                className="text-teal-700"
                size={28}
              />
            </div>

            <div>
              <h3 className="text-3xl font-bold text-slate-900">
                Financing Options
              </h3>

              <p className="text-slate-500">
                Flexible payment plans available.
              </p>
            </div>
          </div>

          <p className="mb-8 leading-7 text-slate-600">
            We provide flexible financing solutions including
            interest-free options for qualified patients, making
            your dream smile easier to achieve.
          </p>

          <div className="space-y-5">
            {finance.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ scale: 1.02 }}
                className="flex items-center justify-between rounded-2xl bg-slate-100 p-5"
              >
                <span className="font-semibold text-slate-900">
                  {item.title}
                </span>

                <span className="text-slate-500">
                  {item.plan}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.button
            type="button"
            onClick={() => navigate("/#appointment", { state: { treatment: "Dental Bridges" } })}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            className="mt-10 w-full cursor-pointer rounded-full bg-teal-700 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-teal-800"
          >
            Check Eligibility
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}

export default BridgePricing;