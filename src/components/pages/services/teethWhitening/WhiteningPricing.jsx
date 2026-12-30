import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function WhiteningPricing() {
  const navigate = useNavigate();
  const features = [
    "Clinical consultation & shade mapping",
    "Full-arch chairside whitening",
    "Take-home maintenance kit",
    "Desensitizing post-care therapy",
  ];

  return (
    <section className="bg-teal-700 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl rounded-[32px] bg-white p-10 shadow-2xl md:p-16"
        >

          {/* Badge */}
          <span className="block text-center text-sm font-semibold uppercase tracking-[4px] text-teal-700">
            Signature Experience
          </span>

          {/* Title */}
          <h2 className="mt-5 text-center text-4xl font-bold text-slate-900 md:text-5xl">
            Professional Teeth Whitening
          </h2>

          {/* Price */}
          <div className="mt-8 text-center">
            <p className="text-sm uppercase tracking-widest text-slate-500">
              Starting From
            </p>

            <h3 className="mt-2 text-6xl font-bold text-teal-700">
              ₹9,999
            </h3>
          </div>

          {/* Features */}
          <div className="my-12 grid gap-6 border-y border-slate-200 py-10 md:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                  <CheckCircle2 size={20} />
                </div>

                <p className="text-slate-700">
                  {feature}
                </p>
              </div>
            ))}
          </div>

          {/* Button */}
          <motion.button
            type="button"
            onClick={() => navigate("/#appointment", { state: { treatment: "Teeth Whitening" } })}
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.98,
            }}
            className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-teal-700 px-8 py-5 text-lg font-semibold text-white shadow-lg transition hover:bg-teal-800"
          >
            Reserve Your Appointment

            <ArrowRight size={22} />
          </motion.button>

          {/* Footer */}
          <p className="mt-6 text-center text-sm text-slate-500">
            Flexible payment options available for all cosmetic dental
            treatments.
          </p>

        </motion.div>
      </div>
    </section>
  );
}

export default WhiteningPricing;