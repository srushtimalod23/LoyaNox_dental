import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

function CrownPricing() {
  const navigate = useNavigate();
  const features = [
    "Comprehensive Exam & Digital Scans",
    "Custom Temporary Crown",
    "Premium Porcelain or Zirconia Crown",
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-6xl flex-col items-center gap-12 rounded-[40px] bg-slate-50 p-8 shadow-xl lg:flex-row lg:p-16"
        >
          {/* Left */}
          <div className="w-full lg:w-1/2">
            <span className="rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-teal-700">
              Transparent Pricing
            </span>

            <h2 className="mt-6 text-4xl font-bold text-slate-900">
              Investment in Your Smile
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              We believe exceptional dentistry should come with complete
              transparency. Every treatment includes premium materials,
              advanced digital technology, and expert craftsmanship.
            </p>

            <div className="mt-10 space-y-5">
              {features.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.15,
                  }}
                  className="flex items-center gap-4"
                >
                  <CheckCircle className="text-teal-600" size={24} />

                  <p className="font-medium text-slate-700">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="w-full lg:w-1/2"
          >
            <div className="rounded-[36px] bg-gradient-to-br from-teal-700 to-teal-900 p-12 text-center text-white shadow-2xl">
              <p className="text-sm font-semibold uppercase tracking-[4px] text-teal-200">
                Premium Crowns
              </p>

              <div className="mt-6 flex items-end justify-center gap-2">
                <span className="text-2xl opacity-70">From</span>

                <span className="text-6xl font-bold">$800</span>
              </div>

              <p className="mt-4 text-teal-100">
                Flexible payment plans available from
              </p>

              <p className="text-2xl font-semibold">
                $65/month
              </p>

              <button
                type="button"
                onClick={() => navigate("/#appointment", { state: { treatment: "Dental Crowns" } })}
                className="mt-10 w-full cursor-pointer rounded-full bg-rose-500 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-rose-600 hover:shadow-xl"
              >
                Schedule Your Visit
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default CrownPricing;