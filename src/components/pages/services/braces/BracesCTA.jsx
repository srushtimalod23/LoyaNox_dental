import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";

function BracesCTA() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[64px] bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 px-8 py-20 text-center shadow-2xl md:px-16 md:py-24"
        >
          {/* Pattern Overlay */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Blur Effects */}
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-4xl">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl font-bold leading-tight text-white md:text-6xl"
            >
              Start Your Journey
              <br />
              to a Perfect Smile
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/80"
            >
              Join hundreds of patients who have discovered their most
              confident smile with our premium orthodontic care,
              personalized treatment plans, and advanced digital technology.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 flex flex-col justify-center gap-6 md:flex-row"
            >
              <motion.button
                type="button"
                onClick={() => navigate("/#appointment", { state: { treatment: "Braces" } })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-amber-400 px-10 py-5 text-lg font-semibold text-slate-900 shadow-xl transition hover:bg-amber-300"
              >
                Book Free Consultation
                <ArrowRight size={20} />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => navigate("/#contact")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-full border-2 border-white px-10 py-5 text-lg font-semibold text-white transition hover:bg-white hover:text-teal-700"
              >
                <Phone size={20} />
                Contact Us
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default BracesCTA;