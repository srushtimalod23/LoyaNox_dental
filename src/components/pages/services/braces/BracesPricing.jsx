import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const includes = [
  "All scans & imaging",
  "Custom appliance fabrication",
  "Retainers included",
];

const financing = [
  {
    title: "0% APR Plans",
    value: "Up to 24 Months",
  },
  {
    title: "Initial Down Payment",
    value: "Flexible $500 - $1,500",
  },
  {
    title: "Insurance Accepted",
    value: "Most PPO Providers",
  },
];

function BracesPricing() {
  const navigate = useNavigate();
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="rounded-full bg-emerald-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-emerald-700">
            Transparent Pricing
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Investing in Your Confidence
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 lg:grid-cols-12">

          {/* Price Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[36px] bg-gradient-to-br from-teal-700 to-emerald-600 p-10 text-white shadow-2xl lg:col-span-4 lg:col-start-2"
          >
            <p className="text-sm uppercase tracking-[4px] text-white/70">
              Treatment Starts At
            </p>

            <h3 className="mt-4 text-6xl font-bold">
              $3,500
            </h3>

            <div className="mt-10 space-y-5">
              {includes.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <CheckCircle
                    size={22}
                    className="text-emerald-300"
                  />

                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Financing Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[36px] bg-slate-50 p-10 shadow-xl lg:col-span-5"
          >
            <h3 className="text-3xl font-bold text-slate-900">
              Flexible Financing Options
            </h3>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Everyone deserves a confident smile. We offer flexible payment
              plans that make premium orthodontic care affordable for every
              family.
            </p>

            <div className="mt-10 space-y-6">
              {financing.map((plan) => (
                <div
                  key={plan.title}
                  className="flex items-center justify-between border-b border-slate-200 pb-5 last:border-none"
                >
                  <span className="font-semibold text-slate-900">
                    {plan.title}
                  </span>

                  <span className="text-slate-500">
                    {plan.value}
                  </span>
                </div>
              ))}
            </div>

            <motion.button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "Braces" } })}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="mt-10 w-full cursor-pointer rounded-full bg-teal-700 py-4 text-lg font-semibold text-white transition hover:bg-teal-800"
            >
              Check Eligibility
            </motion.button>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default BracesPricing;