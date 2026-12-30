import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function WhiteningCTA() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-teal-700 py-24 md:py-32">

      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />

        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10" />

      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-10">

        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-white backdrop-blur"
        >
          Complimentary Consultation
        </motion.span>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          className="mt-8 text-4xl font-bold leading-tight text-white md:text-6xl"
        >
          Ready to Transform
          <span className="block">
            Your Smile?
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.2,
          }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-teal-100"
        >
          Take the first step toward a brighter, more confident smile.
          Book your complimentary consultation today and receive a
          personalized smile assessment with one of our cosmetic
          dental experts.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="mt-12"
        >
          <motion.button
            type="button"
            onClick={() => navigate("/#appointment", { state: { treatment: "Teeth Whitening" } })}
            whileHover={{
              scale: 1.05,
              y: -3,
            }}
            whileTap={{
              scale: 0.96,
            }}
            className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-white px-10 py-5 text-lg font-semibold text-teal-700 shadow-2xl transition hover:bg-slate-100"
          >
            Schedule Your Whitening Consultation

            <ArrowRight size={22} />
          </motion.button>
        </motion.div>

        {/* Bottom Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.45,
          }}
          className="mt-8 text-sm tracking-wide text-teal-100"
        >
          ✓ Free Smile Assessment &nbsp; • &nbsp;
          ✓ No Obligation &nbsp; • &nbsp;
          ✓ Personalized Treatment Plan
        </motion.p>

      </div>
    </section>
  );
}

export default WhiteningCTA;