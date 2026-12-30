import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "../../../../assets/images/compositeFillings/Hero.jpg";

function Hero() {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen overflow-hidden pt-32 lg:pt-0">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Composite Dental Fillings"
          className="h-full w-full object-cover opacity-40"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-teal-100 px-5 py-2 text-sm font-semibold text-teal-700">
            <ShieldCheck size={18} />
            <span>Restorative Care</span>
          </div>

          {/* Heading */}
          <h1 className="mb-6 text-5xl font-bold leading-tight text-slate-900 md:text-6xl lg:text-7xl">
            Composite
            <br />
            Dental Fillings
          </h1>

          {/* Description */}
          <p className="mb-10 max-w-xl text-lg leading-8 text-slate-600">
            Restore your smile with natural-looking, durable restorations.
            Our advanced composite resin fillings blend seamlessly with
            your natural tooth structure for a beautiful and long-lasting
            result.
          </p>

          {/* Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <motion.button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "Composite Fillings" } })}
              whileHover={{ scale: 0.97 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer rounded-full bg-teal-600 px-10 py-4 font-semibold text-white shadow-lg transition hover:bg-teal-700"
            >
              Book Treatment
            </motion.button>

            <motion.button
              type="button"
              onClick={() => document.getElementById("fillings-pricing")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{ scale: 0.97 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer rounded-full border border-slate-300 bg-white px-10 py-4 font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              View Pricing
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
