import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";

function CTA() {
  const navigate = useNavigate();
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 px-8 py-20 text-center shadow-2xl md:px-16"
        >
          {/* Background Circles */}
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>

          <div className="relative z-10 mx-auto max-w-3xl">
            <h2 className="text-4xl font-bold text-white md:text-5xl">
              Begin Your Journey to a Refined Smile
            </h2>

            <p className="mt-6 text-lg leading-8 text-teal-50">
              Dr. Robert Chen is currently accepting new patients for
              cosmetic and restorative consultations. Book your
              personalized assessment today.
            </p>

            <motion.button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "General Dentistry" } })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="mt-10 inline-flex cursor-pointer items-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-teal-700 shadow-lg transition"
            >
              <CalendarDays size={20} />
              Book a Consultation with Dr. Chen
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CTA;