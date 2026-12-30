import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import doctor from "../../../assets/images/team/doctor3-banner.jpg";

function HeroJames() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-40 pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12">

        {/* Left Content */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8 lg:col-span-5"
        >
          <div>
            <span className="font-semibold uppercase tracking-[4px] text-rose-500">
              Cosmetic Specialist
            </span>

            <h1 className="mt-3 text-5xl font-bold text-slate-900 md:text-6xl">
              Dr. James Wilson
            </h1>
          </div>

          <p className="text-lg leading-8 text-slate-600">
            With over 15 years of dedicated experience in aesthetic dentistry,
            Dr. Wilson transforms lives through the art and science of smile
            design. He specializes in porcelain veneers, smile makeovers,
            cosmetic bonding, and full-mouth rehabilitation.
          </p>

          <div className="flex flex-wrap gap-5">

            <motion.button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "Cosmetic Dentistry" } })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="cursor-pointer rounded-full bg-rose-500 px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-rose-600"
            >
              Schedule Consultation
            </motion.button>

            <motion.button
              type="button"
              onClick={() => navigate("/#before-after")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="cursor-pointer rounded-full border-2 border-teal-700 px-8 py-4 font-semibold text-teal-700 transition hover:bg-teal-700 hover:text-white"
            >
              View Case Studies
            </motion.button>

          </div>
        </motion.div>

        {/* Right Image */}

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-7"
        >
          <div className="overflow-hidden rounded-[40px] shadow-2xl">
            <img
              src={doctor}
              alt="Dr. James Wilson"
              className="aspect-[16/9] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default HeroJames;