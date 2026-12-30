import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import hero from "../../../../assets/images/bridges/hero.jpg";

function BridgeHero() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 pt-32 pb-24">
      {/* Background Blur */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-teal-200/30 blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-rose-200/30 blur-[120px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-8 lg:col-span-5"
        >
          <span className="inline-block rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold tracking-[3px] text-teal-700">
            RESTORATIVE EXCELLENCE
          </span>

          <h1 className="text-5xl font-bold leading-tight text-slate-900 lg:text-6xl">
            Restore Your Smile with Precision Dental Bridges
          </h1>

          <p className="max-w-lg text-lg leading-8 text-slate-600">
            Blending artisan-level aesthetics with advanced restorative
            dentistry to replace missing teeth and restore both your confidence
            and oral health.
          </p>

          <div className="flex flex-wrap gap-5 pt-2">
            <motion.button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "Dental Bridges" } })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer rounded-full bg-rose-600 px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-rose-700"
            >
              Book Consultation
            </motion.button>

            <motion.button
              type="button"
              onClick={() => document.getElementById("bridge-results")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer rounded-full border-2 border-slate-300 px-8 py-4 font-semibold text-slate-800 transition hover:border-teal-600 hover:text-teal-600"
            >
              View Success Stories
            </motion.button>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative lg:col-span-7"
        >
          <div className="group relative overflow-hidden rounded-[40px] shadow-2xl">

            <img
              src={hero}
              alt="Dental Bridges"
              className="h-[600px] w-full object-cover transition duration-700 group-hover:scale-105"
            />

            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            {/* Floating Review Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-8 left-8 max-w-sm rounded-3xl bg-white/90 p-6 backdrop-blur-xl shadow-2xl"
            >
              <p className="text-lg font-medium italic text-slate-900">
                "My new bridge feels so natural, I completely forgot it was even
                there."
              </p>

              <p className="mt-3 text-sm font-semibold text-teal-700">
                — Sarah J., Patient
              </p>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default BridgeHero;