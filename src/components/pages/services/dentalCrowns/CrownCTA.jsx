import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function CrownCTA() {
  const navigate = useNavigate();
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[48px] bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 px-8 py-20 text-center shadow-2xl md:px-16"
        >
          {/* Background Blur */}
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-rose-300/20 blur-[100px]" />

          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-cyan-300/20 blur-[100px]" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-3xl">
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-bold text-white md:text-5xl"
            >
              Ready to Revitalize Your Smile?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/90"
            >
              Experience the perfect combination of advanced dental care,
              premium materials, and compassionate treatment. Schedule your
              consultation today and take the first step toward a stronger,
              healthier smile.
            </motion.p>

            <motion.button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "Dental Crowns" } })}
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 inline-flex cursor-pointer items-center gap-3 rounded-full bg-white px-10 py-4 text-lg font-semibold text-teal-700 shadow-xl transition-all duration-300 hover:bg-slate-100"
            >
              Book Your Consultation Today
              <ArrowRight size={20} />
            </motion.button>
          </div>

          {/* Decorative Circles */}
          <div className="absolute left-12 top-12 h-3 w-3 rounded-full bg-white/30"></div>
          <div className="absolute right-16 bottom-16 h-4 w-4 rounded-full bg-white/20"></div>
          <div className="absolute left-1/2 top-8 h-2 w-2 rounded-full bg-white/30"></div>
        </motion.div>
      </div>
    </section>
  );
}

export default CrownCTA;