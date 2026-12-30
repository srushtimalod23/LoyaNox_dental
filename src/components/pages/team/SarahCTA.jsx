import { motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";
import { useNavigate } from "react-router-dom";

function SarahCTA() {
  const navigate = useNavigate();
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[48px] bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 px-8 py-20 text-center shadow-2xl md:px-20"
        >
          {/* Background Glow */}

          <div className="absolute inset-0 opacity-20">
            <div className="h-full w-full bg-[radial-gradient(circle_at_center,white_0%,transparent_70%)]" />
          </div>

          {/* Content */}

          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="inline-block rounded-full bg-white/20 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-white">
              Let's Get Started
            </span>

            <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
              Ready to Start Your Journey?
            </h2>

            <p className="mt-6 text-lg leading-8 text-white/80">
              Schedule a personalized consultation with Dr. Sarah Miller and
              take the first step toward the healthy, confident smile you've
              always wanted.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-5 sm:flex-row">
              <motion.button
                type="button"
                onClick={() => navigate("/#appointment", { state: { treatment: "Braces" } })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-rose-500 px-10 py-4 font-semibold text-white shadow-lg transition hover:bg-rose-600"
              >
                Book Appointment
                <ArrowRight size={20} />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => navigate("/#contact")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-white px-10 py-4 font-semibold text-white transition hover:bg-white hover:text-teal-700"
              >
                <PhoneCall size={20} />
                Contact Our Office
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default SarahCTA;