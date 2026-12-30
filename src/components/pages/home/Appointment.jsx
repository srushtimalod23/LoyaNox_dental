import { motion } from "framer-motion";
import AppointmentForm from "./AppointmentForm";

function Appointment() {
  return (
    <section  id="appointment"className="bg-teal-900 py-24">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 uppercase tracking-[5px] text-teal-300">
            Book Appointment
          </p>

          <h2 className="text-5xl font-bold leading-tight text-white">
            Ready for a
            <br />
            Transformation?
          </h2>

          <p className="mt-8 text-lg leading-8 text-teal-100">
            Book your initial consultation today and let our experienced
            specialists create a personalized treatment plan for your perfect
            smile.
          </p>
        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <AppointmentForm />
        </motion.div>

      </div>
    </section>
  );
}

export default Appointment;