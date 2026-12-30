import { motion } from "framer-motion";
import { CalendarDays, PhoneCall } from "lucide-react";
import { useNavigate } from "react-router-dom";

function EmmaAction() {
  const navigate = useNavigate();

  return (
    <section className="bg-teal-900 py-24 px-6 md:px-16 text-white">
      <div className="max-w-7xl mx-auto text-center">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            Ready to Transform
            <br />
            Your Smile?
          </h2>

          <p className="text-lg md:text-xl text-teal-100 max-w-2xl mx-auto leading-relaxed mb-12">
            Experience the serene care of our lead hygienist, Emma Thompson.
            Book your next visit today and begin your journey toward a
            healthier, brighter smile.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >

          {/* Primary Button */}
          <motion.button
            type="button"
            onClick={() => navigate("/#appointment", { state: { treatment: "Dental Hygiene" } })}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="
              inline-flex
              items-center
              justify-center
              gap-3
              px-10
              py-4
              rounded-full
              bg-rose-500
              hover:bg-rose-600
              text-white
              font-semibold
              text-lg
              shadow-xl
              transition-all
              duration-300
            "
          >
            <CalendarDays size={22} />
            Book Appointment
          </motion.button>

          {/* Secondary Button */}
          <motion.button
            type="button"
            onClick={() => navigate("/#contact")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="
              inline-flex
              items-center
              justify-center
              gap-3
              px-10
              py-4
              rounded-full
              border-2
              border-white
              text-white
              font-semibold
              text-lg
              hover:bg-white
              hover:text-teal-900
              transition-all
              duration-300
            "
          >
            <PhoneCall size={22} />
            Contact Our Office
          </motion.button>

        </motion.div>

      </div>
    </section>
  );
}

export default EmmaAction;