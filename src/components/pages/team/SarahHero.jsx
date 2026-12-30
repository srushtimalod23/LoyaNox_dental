import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";
import doctor2 from "../../../assets/images/team/doctor2.jpg";

function SarahHero() {
  const navigate = useNavigate();
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-slate-100 pt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={doctor2}
          alt="Dr. Sarah Miller"
          className="h-full w-full object-cover object-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          {/* Badge */}
          <span className="mb-6 inline-block rounded-full bg-rose-100 px-5 py-2 text-sm font-semibold tracking-wider text-rose-600">
            OUR SPECIALISTS
          </span>

          {/* Heading */}
          <h1 className="mb-4 text-6xl font-bold text-slate-900">
            Dr. Sarah Miller
          </h1>

          <p className="mb-8 text-2xl font-medium text-slate-600">
            Orthodontic Specialist
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <motion.button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "Braces" } })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="flex cursor-pointer items-center gap-2 rounded-full bg-teal-600 px-8 py-4 font-semibold text-white shadow-lg"
            >
              <CalendarDays size={20} />
              Schedule Consultation
            </motion.button>

            <motion.button
              type="button"
              onClick={() => document.getElementById("sarah-philosophy")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="cursor-pointer rounded-full border-2 border-teal-600 px-8 py-4 font-semibold text-teal-600 transition hover:bg-teal-600 hover:text-white"
            >
              View Philosophy
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default SarahHero;
