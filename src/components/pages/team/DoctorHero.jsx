import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import doctor from "../../../assets/images/team/doctor1.jpg";

function DoctorHero() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 pt-32 pb-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-12 lg:px-8">
        
        {/* Doctor Image */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="order-2 lg:order-1 lg:col-span-5"
        >
          <div className="group relative">
            <div className="absolute -inset-5 rounded-[40px] bg-teal-500/10 blur-3xl transition-all duration-500 group-hover:bg-teal-500/20"></div>

            <img
              src={doctor}
              alt="Dr. Robert Chen"
              className="relative aspect-[4/5] w-full rounded-[36px] object-cover shadow-2xl transition duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="order-1 space-y-8 lg:order-2 lg:col-span-7"
        >
          <div>
            <span className="inline-block rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold tracking-[3px] text-teal-700">
              PRINCIPAL DENTIST
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-slate-900 lg:text-6xl">
              Dr. Robert Chen
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              With over <strong>15 years of experience</strong>, Dr. Robert
              Chen combines advanced dental techniques with compassionate,
              patient-focused care. His passion for cosmetic and restorative
              dentistry has helped thousands of patients achieve healthier,
              brighter smiles with confidence.
            </p>
          </div>

          <div className="flex flex-wrap gap-5">
            <button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "General Dentistry" } })}
              className="cursor-pointer rounded-full bg-rose-600 px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-rose-700"
            >
              Schedule Consultation
            </button>

            <button
              type="button"
              onClick={() => navigate("/#before-after")}
              className="cursor-pointer rounded-full border-2 border-slate-300 px-8 py-4 font-semibold text-slate-800 transition hover:border-teal-600 hover:text-teal-600"
            >
              View Case Studies
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default DoctorHero;