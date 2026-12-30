import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import crownsHero from "../../../../assets/images/crowns/crowns-hero.jpg";

function HeroCrowns() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden pt-32 md:pt-36 pb-24">

      <div className="max-w-7xl mx-auto px-6 md:px-16 grid lg:grid-cols-12 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <span className="uppercase tracking-[0.3em] text-rose-500 font-semibold text-sm block mb-4">
            Restorative Dentistry
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
            Restore Your Smile with Custom Dental Crowns
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed max-w-xl mb-10">
            Blending surgical precision with artistic mastery, our custom
            crowns offer a permanent solution for damaged teeth, restoring
            both durability and radiant aesthetics.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">

            {/* Primary Button */}
            <motion.button
              type="button"
              onClick={() => navigate("/#appointment", { state: { treatment: "Dental Crowns" } })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="
                inline-flex
                items-center
                justify-center
                gap-3
                rounded-full
                bg-teal-700
                hover:bg-teal-800
                text-white
                px-8
                py-4
                font-semibold
                shadow-lg
                transition-all
              "
            >
              Book Your Consultation
              <ArrowRight size={20} />
            </motion.button>

            {/* Secondary Button */}
            <motion.button
              type="button"
              onClick={() => document.getElementById("crown-results")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="
                rounded-full
                border
                border-slate-300
                px-8
                py-4
                font-semibold
                text-slate-800
                hover:border-teal-700
                hover:text-teal-700
                transition-all
              "
            >
              View Results Gallery
            </motion.button>

          </div>

        </motion.div>

        {/* Right Image */}
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">

            <img
              src={crownsHero}
              alt="Dental Crowns"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default HeroCrowns;