import { motion } from "framer-motion";
import { Star, BadgeCheck, ThumbsUp } from "lucide-react";

import heroImage from "../../../assets/images/hero/hero.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="overflow-hidden bg-slate-50 pt-36 pb-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* Left Content */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-extrabold leading-tight text-slate-900 md:text-6xl">
            Because Every
            <br />
            Smile Matters
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Experience world-class dental care in a boutique clinical setting.
            We combine innovative technology with personalized warmth to create
            a comfortable and confident dental experience.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <button
              type="button"
              onClick={() => document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" })}
              className="cursor-pointer rounded-full bg-rose-700 px-8 py-4 font-semibold text-white transition hover:bg-rose-600"
            >
              Book Appointment
            </button>

            <button
              type="button"
              onClick={() => document.getElementById("treatments")?.scrollIntoView({ behavior: "smooth" })}
              className="cursor-pointer rounded-full border border-teal-700 px-8 py-4 font-semibold text-teal-700 transition hover:bg-teal-700 hover:text-white"
            >
              Explore Treatments
            </button>
          </div>
        </motion.div>

        {/* Right Image */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img
            src={heroImage}
            alt="Dental Clinic"
            className="h-[650px] w-full rounded-3xl object-cover shadow-2xl"
          />

          {/* Review Card */}

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="absolute -left-6 top-20 rounded-2xl bg-white p-5 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <Star className="fill-yellow-400 text-yellow-400" />

              <div>
                <h4 className="font-bold text-slate-900">
                  4.9 Rating
                </h4>

                <p className="text-sm text-slate-500">
                  5,000+ Happy Patients
                </p>
              </div>
            </div>
          </motion.div>

          {/* Experience Card */}

          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{
              repeat: Infinity,
              duration: 2.5,
            }}
            className="absolute -right-6 bottom-44 rounded-2xl bg-white p-5 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <BadgeCheck className="text-teal-700" />

              <div>
                <h4 className="font-bold text-slate-900">
                  20+ Years
                </h4>

                <p className="text-sm text-slate-500">
                  Expert Dental Care
                </p>
              </div>
            </div>
          </motion.div>

          {/* Satisfaction Card */}

          <motion.div
            animate={{ x: [0, 8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="absolute bottom-0 left-1/3 rounded-2xl bg-white p-5 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <ThumbsUp className="text-rose-500" />

              <div>
                <h4 className="font-bold text-slate-900">
                  100% Satisfaction
                </h4>

                <p className="text-sm text-slate-500">
                  Quality Guaranteed
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;