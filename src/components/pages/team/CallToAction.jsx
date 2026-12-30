import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function CallToAction() {
  const navigate = useNavigate();

  return (
    <section className="mb-20 mx-6 md:mx-10 lg:mx-16">
      <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 p-10 md:p-16 lg:p-20 text-center shadow-xl">

        {/* Background Decoration */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <circle cx="10" cy="10" r="30" fill="white" />
            <circle cx="90" cy="90" r="40" fill="white" />
          </svg>
        </div>

        {/* Content */}
        <motion.div
          className="relative z-10 max-w-3xl mx-auto space-y-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Transform Your Smile with Dr. Wilson
          </h2>

          <p className="text-lg text-teal-50 leading-relaxed">
            Ready to discover your best self? Schedule a private one-on-one
            consultation to discuss your vision for the perfect smile.
          </p>

          <motion.button
            type="button"
            onClick={() => navigate("/#appointment", { state: { treatment: "Cosmetic Dentistry" } })}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              bg-white
              hover:bg-slate-100
              text-teal-700
              px-10 md:px-12
              py-4 md:py-5
              rounded-full
              font-semibold
              shadow-2xl
              transition
            "
          >
            Book a Consultation
          </motion.button>

        </motion.div>

      </div>
    </section>
  );
}

export default CallToAction;