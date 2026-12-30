import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "../../../../assets/images/dental-hygiene/hero.jpg";

function Hero() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 pt-36 pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold text-teal-700">
            <BadgeCheck size={18} />
            <span>Foundational Oral Care</span>
          </div>

          <h1 className="mb-6 text-5xl font-bold leading-tight text-slate-900 lg:text-6xl">
            Professional
            <br />
            Dental Hygiene.
          </h1>

          <p className="mb-10 max-w-xl text-lg leading-8 text-slate-600">
            The foundation of a healthy, radiant smile. Regular professional
            cleanings help prevent gum disease, remove plaque, and keep your
            teeth looking their best.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "Dental Hygiene" } })}
              className="cursor-pointer rounded-full bg-teal-600 px-8 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-teal-700"
            >
              Book Your Cleaning
            </button>

            <button
              type="button"
              onClick={() => document.getElementById("hygiene-pricing")?.scrollIntoView({ behavior: "smooth" })}
              className="cursor-pointer rounded-full border border-slate-300 px-8 py-4 font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              View Pricing
            </button>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          {/* Background Glow */}
          <div className="absolute -inset-6 rounded-3xl bg-teal-200/30 blur-3xl" />

          <div className="relative overflow-hidden rounded-3xl shadow-2xl">
            <img
              src={heroImage}
              alt="Dental Hygiene"
              className="h-[550px] w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;