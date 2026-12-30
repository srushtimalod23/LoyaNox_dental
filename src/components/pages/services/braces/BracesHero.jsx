import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import bracesHero from "../../../../assets/images/braces/braces-hero.jpg";

function BracesHero() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 pt-32 pb-24 lg:pt-36 lg:pb-32">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={bracesHero}
          alt="Modern Orthodontic Treatment"
          className="h-full w-full object-cover opacity-20"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold tracking-[2px] text-teal-700">
            <CheckCircle size={18} />
            Cosmetic Excellence
          </span>

          <h1 className="mt-8 text-5xl font-bold leading-tight text-slate-900 lg:text-6xl">
            Transform Your Smile with
            <span className="block text-teal-700">
              Modern Orthodontics
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            From invisible clear aligners to precision traditional braces,
            we provide personalized orthodontic treatments for children,
            teenagers, and adults using advanced technology and
            compassionate care.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <motion.button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "Braces" } })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer rounded-full bg-rose-600 px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-rose-700"
            >
              Book a Consultation
            </motion.button>

            <motion.button
              type="button"
              onClick={() => document.getElementById("braces-results")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-teal-700 px-8 py-4 font-semibold text-teal-700 transition hover:bg-teal-700 hover:text-white"
            >
              View Results
              <ArrowRight size={18} />
            </motion.button>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:block lg:col-span-5"
        >
          <div className="relative">
            <div className="absolute -inset-6 rounded-[40px] bg-teal-500/10 blur-3xl"></div>

            <img
              src={bracesHero}
              alt="Braces Treatment"
              className="relative h-[620px] w-full rounded-[36px] object-cover shadow-2xl"
            />

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="absolute bottom-8 left-8 rounded-3xl bg-white/90 p-6 shadow-xl backdrop-blur"
            >
              <p className="text-lg font-semibold italic text-slate-800">
                "My smile has completely changed!"
              </p>

              <p className="mt-2 text-sm text-slate-500">
                — Emily, Invisalign Patient
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default BracesHero;