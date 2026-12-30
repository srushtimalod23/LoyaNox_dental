import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Pricing() {
  const navigate = useNavigate();
  return (
    <section id="fillings-pricing" className="relative overflow-hidden bg-teal-50 py-24">
      {/* Background Icon */}
      <ShieldCheck
        className="absolute -right-20 top-0 h-[350px] w-[350px] text-teal-200 opacity-20"
        strokeWidth={1}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center justify-between gap-10 rounded-[40px] bg-white p-10 shadow-2xl lg:flex-row lg:p-16"
        >
          {/* Left Side */}
          <div className="max-w-2xl">
            <span className="mb-3 inline-block rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-700">
              Transparent Pricing
            </span>

            <h2 className="mb-6 text-4xl font-bold text-slate-900 lg:text-5xl">
              Investment in Your Smile
            </h2>

            <p className="text-lg leading-8 text-slate-600">
              We believe quality dental care should be clear and transparent.
              Most insurance providers include composite fillings as part of
              their standard restorative treatment benefits.
            </p>
          </div>

          {/* Pricing Card */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-sm rounded-3xl bg-slate-50 p-10 text-center shadow-lg"
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-teal-600">
              Starting From
            </p>

            <h3 className="mb-6 text-6xl font-bold text-slate-900">
              $150
            </h3>

            <button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "Composite Fillings" } })}
              className="w-full cursor-pointer rounded-full bg-teal-600 px-6 py-4 font-semibold text-white transition hover:bg-teal-700"
            >
              Book Appointment
            </button>

            <p className="mt-5 text-sm text-slate-500">
              *Final cost depends on the size and complexity of the restoration.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Pricing;