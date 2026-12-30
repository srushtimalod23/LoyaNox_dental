import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";

import hero from "../../../../assets/images/whitening/hero.jpg";

function WhiteningHero() {
  const navigate = useNavigate();
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden py-20 md:py-28">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Professional Teeth Whitening"
          className="h-full w-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-teal-700"
          >
            Premium Cosmetic Care
          </motion.span>


          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-10 text-5xl font-bold leading-[1.15] text-slate-900 md:text-7xl"
          >
            Radiant Smiles,
            <br />
            Professionally

            <span className="block text-teal-700">
              Brightened
            </span>
          </motion.h1>


          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-10 max-w-xl text-lg leading-8 text-slate-600"
          >
            Experience a brighter, more confident smile with our
            professional in-clinic whitening treatments. Safe,
            clinically proven, and capable of lifting stains by
            several shades in a single appointment.
          </motion.p>


          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-12 flex flex-wrap gap-6"
          >

            {/* Primary Button */}
            <motion.button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "Teeth Whitening" } })}
              whileHover={{
                scale: 1.05,
                y: -3,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-teal-700 px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-teal-800"
            >
              Book Whitening

              <ArrowRight size={20} />
            </motion.button>


            {/* Secondary Button */}
            <motion.button
              type="button"
              onClick={() => document.getElementById("whitening-results")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="inline-flex cursor-pointer items-center gap-3 rounded-full border-2 border-slate-300 bg-white/80 px-8 py-4 font-semibold text-slate-800 backdrop-blur transition hover:border-teal-700 hover:text-teal-700"
            >
              <Play size={18} />

              View Results
            </motion.button>

          </motion.div>


          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
            className="mt-20 grid max-w-xl grid-cols-3 gap-8"
          >

            <div>
              <h3 className="text-4xl font-bold text-teal-700">
                60+
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Minutes Treatment
              </p>
            </div>


            <div>
              <h3 className="text-4xl font-bold text-teal-700">
                8+
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Shades Whiter
              </p>
            </div>


            <div>
              <h3 className="text-4xl font-bold text-teal-700">
                100%
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Safe Procedure
              </p>
            </div>

          </motion.div>


        </motion.div>
      </div>
    </section>
  );
}

export default WhiteningHero;